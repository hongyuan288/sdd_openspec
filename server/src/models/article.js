/**
 * Article 数据模型 — 文章 CRUD
 * 使用 better-sqlite3 同步 API
 */
const { getDB } = require('../db/init');
const { validateStatus, ALLOWED_STATUSES } = require('../utils/status');

// ── 创建 ──────────────────────────────────────────

function create({ title, content, author_id, status = 'draft' }) {
  if (!validateStatus(status)) throw new Error(`Invalid status: ${status}`);
  const db = getDB();
  const result = db.prepare(
    'INSERT INTO articles (title, content, author_id, status) VALUES (?, ?, ?, ?)'
  ).run(title, content, author_id, status);
  return findById(result.lastInsertRowid);
}

// ── 查询 ──────────────────────────────────────────

function findById(id) {
  const db = getDB();
  return db.prepare(`
    SELECT a.*, u.username AS author_name
    FROM articles a
    JOIN users u ON a.author_id = u.id
    WHERE a.id = ?
  `).get(id);
}

function findAll({ status = 'published', page = 1, limit = 20, author_id } = {}) {
  const db = getDB();
  const conditions = [];
  const params = [];

  if (ALLOWED_STATUSES.includes(status)) {
    conditions.push('a.status = ?');
    params.push(status);
  }

  // 草稿仅作者可见；已发布和已归档所有登录用户可见
  if (status === 'draft' && author_id) {
    conditions.push('a.author_id = ?');
    params.push(author_id);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const offset = (Math.max(1, page) - 1) * Math.max(1, Math.min(100, limit));

  const rows = db.prepare(`
    SELECT a.*, u.username AS author_name
    FROM articles a
    JOIN users u ON a.author_id = u.id
    ${where}
    ORDER BY a.created_at DESC
    LIMIT ? OFFSET ?
  `).all(...params, Math.max(1, Math.min(100, limit)), offset);

  const total = db.prepare(`
    SELECT COUNT(*) AS count FROM articles a ${where}
  `).get(...params).count;

  return { rows, total, page: Math.max(1, page), limit: Math.max(1, Math.min(100, limit)) };
}

// ── 更新 ──────────────────────────────────────────

function update(id, { title, content, status }) {
  if (status && !validateStatus(status)) throw new Error(`Invalid status: ${status}`);
  const db = getDB();
  const sets = [];
  const params = [];

  if (title !== undefined) { sets.push('title = ?'); params.push(title); }
  if (content !== undefined) { sets.push('content = ?'); params.push(content); }
  if (status !== undefined) { sets.push('status = ?'); params.push(status); }

  if (sets.length === 0) return findById(id);

  sets.push("updated_at = datetime('now')");
  params.push(id);

  db.prepare(`UPDATE articles SET ${sets.join(', ')} WHERE id = ?`).run(...params);
  return findById(id);
}

// ── 删除 ──────────────────────────────────────────

function remove(id) {
  const db = getDB();
  db.prepare('DELETE FROM articles WHERE id = ?').run(id);
}

module.exports = { create, findById, findAll, update, remove, ALLOWED_STATUSES };
