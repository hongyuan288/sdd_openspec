/**
 * 管理员路由
 */
const express = require('express');
const { verifyToken } = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');
const { getDB } = require('../db/init');

const router = express.Router();

router.use(verifyToken);
router.use(requireRole('admin'));

// GET /api/v1/admin/users — 查看所有用户
router.get('/users', (req, res) => {
  const db = getDB();
  const users = db.prepare(
    'SELECT id, username, email, role, created_at FROM users ORDER BY id'
  ).all();
  res.json(users);
});

module.exports = router;
