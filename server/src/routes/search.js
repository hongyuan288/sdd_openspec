/**
 * 搜索路由 — FTS5 + LIKE 降级
 * GET /api/v1/search?q=keyword
 */
const express = require('express');
const rateLimit = require('express-rate-limit');
const { verifyToken } = require('../middleware/auth');
const { getDB } = require('../db/init');

const router = express.Router();

router.use(verifyToken);

const searchLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: '请求过于频繁，请稍后再试' },
});

function highlight(text, keyword, maxLen) {
  const idx = text.toLowerCase().indexOf(keyword.toLowerCase());
  if (idx === -1) return text.substring(0, maxLen);
  const start = Math.max(0, idx - 20);
  const snippet = text.substring(start, idx + keyword.length + 60);
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return (start > 0 ? '...' : '') + snippet.replace(
    new RegExp(`(${escaped})`, 'gi'),
    '<mark>$1</mark>'
  );
}

router.get('/', searchLimiter, (req, res) => {
  const q = (req.query.q || '').trim();

  if (!q) {
    return res.status(400).json({ error: '搜索关键词不能为空' });
  }

  const db = getDB();

  // 1) FTS5 全文搜索（英文有效，中文有限）
  const safeQ = q.replace(/["*()^]/g, '').split(/\s+/).filter(Boolean).join(' OR ');

  let rows = db.prepare(`
    SELECT a.id, a.title, a.content, a.status, a.author_id, a.created_at,
      u.username AS author_name,
      snippet(articles_fts, 0, '<mark>', '</mark>', '...', 32) AS title_highlight,
      snippet(articles_fts, 1, '<mark>', '</mark>', '...', 64) AS content_highlight
    FROM articles_fts f
    JOIN articles a ON a.id = f.rowid
    JOIN users u ON a.author_id = u.id
    WHERE articles_fts MATCH ? AND a.status = 'published'
    ORDER BY rank LIMIT 50
  `).all(safeQ);

  // 2) FTS5 无结果时 LIKE 降级（中文等 CJK 查询）
  if (rows.length === 0) {
    const like = `%${q}%`;
    rows = db.prepare(`
      SELECT a.id, a.title, a.content, a.status, a.author_id, a.created_at,
        u.username AS author_name
      FROM articles a
      JOIN users u ON a.author_id = u.id
      WHERE a.status = 'published'
        AND (a.title LIKE ? OR a.content LIKE ?)
      ORDER BY a.created_at DESC
      LIMIT 50
    `).all(like, like);

    // 手动高亮
    rows = rows.map((r) => ({
      ...r,
      title_highlight: highlight(r.title, q, 32),
      content_highlight: highlight(r.content, q, 64),
    }));
  }

  res.json({ query: q, results: rows });
});

module.exports = router;
