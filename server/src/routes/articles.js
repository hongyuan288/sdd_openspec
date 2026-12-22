/**
 * 文章路由 — 完整 CRUD（含权限控制）
 */
const express = require('express');
const { verifyToken } = require('../middleware/auth');
const requireOwner = require('../middleware/requireOwner');
const article = require('../models/article');
const { canTransition } = require('../utils/status');

const router = express.Router();

router.use(verifyToken);

// ── GET /api/v1/articles ──────────────────────────

router.get('/', (req, res) => {
  const { status, page, limit } = req.query;
  const result = article.findAll({
    status,
    page: parseInt(page, 10) || 1,
    limit: parseInt(limit, 10) || 20,
    author_id: req.user.role === 'admin' ? undefined : req.user.id,
  });
  res.json(result);
});

// ── GET /api/v1/articles/:id ──────────────────────

router.get('/:id', (req, res) => {
  const a = article.findById(req.params.id);
  if (!a) return res.status(404).json({ error: '文章不存在' });
  if (a.status === 'draft' && a.author_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(404).json({ error: '文章不存在' });
  }
  res.json(a);
});

// ── POST /api/v1/articles ─────────────────────────

router.post('/', (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(422).json({ error: '标题和正文为必填项' });
  }

  const a = article.create({ title, content, author_id: req.user.id });
  res.status(201).json(a);
});

// ── PUT /api/v1/articles/:id ──────────────────────

router.put('/:id', requireOwner((req) => article.findById(req.params.id)), (req, res) => {
  const a = req.resource;
  const { title, content, status } = req.body;

  // 已归档文章：admin 可绕过，普通作者不可
  if (a.status === 'archived' && req.user.role !== 'admin') {
    return res.status(422).json({ error: '已归档文章不可修改' });
  }

  // 已发布文章需先撤回才能编辑内容（admin 可绕过）
  if (a.status === 'published' && (title || content) && status !== 'draft' && req.user.role !== 'admin') {
    return res.status(422).json({ error: '已发布文章需先撤回为草稿后再编辑' });
  }

  // 状态变更校验（所有人适用）
  if (status && status !== a.status && !canTransition(a.status, status)) {
    return res.status(422).json({ error: `不允许从 ${a.status} 变更为 ${status}` });
  }

  const updated = article.update(a.id, { title, content, status });
  res.json(updated);
});

// ── DELETE /api/v1/articles/:id ────────────────────

router.delete('/:id', requireOwner((req) => article.findById(req.params.id)), (req, res) => {
  article.remove(req.resource.id);
  res.status(204).end();
});

module.exports = router;
