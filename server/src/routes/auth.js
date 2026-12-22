/**
 * 认证路由 — 用户注册和登录
 * POST /api/v1/auth/register
 * POST /api/v1/auth/login
 */
const express = require('express');
const rateLimit = require('express-rate-limit');
const { getDB } = require('../db/init');
const { sign } = require('../utils/jwt');
const { hash, compare } = require('../utils/password');

const router = express.Router();

// 登录接口 rate limiting：每个 IP 每分钟最多 20 次
const loginLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: '请求过于频繁，请稍后重试' },
});

// ── 输入校验 ──────────────────────────────────────────

const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
const USERNAME_RE = /^[一-龥a-zA-Z0-9_]{2,20}$/;

const LOCKOUT_THRESHOLD = 5;
const LOCKOUT_MINUTES = 15;

function stripPassword(user) {
  const { password_hash, ...safe } = user;
  return safe;
}

// ── POST /api/v1/auth/register ─────────────────────────

router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // 校验必填字段
    if (!username || !email || !password) {
      return res.status(422).json({ error: '用户名、邮箱和密码为必填项' });
    }

    // 校验邮箱格式
    if (!EMAIL_RE.test(email)) {
      return res.status(422).json({ error: '邮箱格式无效' });
    }

    // 校验用户名
    if (!USERNAME_RE.test(username)) {
      return res.status(422).json({ error: '用户名只能包含中文、英文、数字和下划线' });
    }

    // 校验密码长度
    if (password.length < 8 || password.length > 64) {
      return res.status(422).json({ error: '密码长度要求为 8-64 位' });
    }

    const db = getDB();

    // 检查邮箱是否已被占用
    const existing = db.prepare('SELECT id FROM users WHERE email = ? OR username = ?').get(email, username);
    if (existing) {
      const byEmail = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
      if (byEmail) {
        return res.status(409).json({ error: '该邮箱已被注册，请直接登录或使用其他邮箱' });
      }
      return res.status(409).json({ error: '该用户名已被占用' });
    }

    // 创建用户
    const password_hash = await hash(password);
    const result = db.prepare(
      'INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)'
    ).run(username, email, password_hash, 'user');

    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
    const token = sign({ id: user.id, username: user.username, email: user.email, role: user.role });

    res.status(201).json({ token, user: stripPassword(user) });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// ── POST /api/v1/auth/login ────────────────────────────

router.post('/login', loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(401).json({ error: '邮箱或密码错误' });
    }

    const db = getDB();
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

    // 统一错误信息，防止用户名枚举攻击
    const AUTH_ERROR = { error: '邮箱或密码错误' };

    if (!user) {
      return res.status(401).json(AUTH_ERROR);
    }

    // 检查锁定状态
    if (user.locked_until) {
      const lockedUntil = new Date(user.locked_until + 'Z'); // SQLite stores UTC without TZ
      if (new Date() < lockedUntil) {
        const minutes = Math.ceil((lockedUntil - new Date()) / 60000);
        return res.status(429).json({ error: `登录尝试次数过多，请 ${minutes} 分钟后重试` });
      }
      // 锁定期已过，重置
      db.prepare('UPDATE users SET failed_attempts = 0, locked_until = NULL WHERE id = ?').run(user.id);
    }

    // 验证密码
    const valid = await compare(password, user.password_hash);
    if (!valid) {
      // 增加失败计数
      const newCount = (user.failed_attempts || 0) + 1;
      if (newCount >= LOCKOUT_THRESHOLD) {
        const lockUntil = new Date(Date.now() + LOCKOUT_MINUTES * 60000);
        db.prepare('UPDATE users SET failed_attempts = ?, locked_until = ? WHERE id = ?')
          .run(newCount, lockUntil.toISOString().replace('T', ' ').replace(/\.\d{3}Z$/, ''), user.id);
        return res.status(429).json({ error: `登录尝试次数过多，请 ${LOCKOUT_MINUTES} 分钟后重试` });
      }
      db.prepare('UPDATE users SET failed_attempts = ? WHERE id = ?').run(newCount, user.id);
      return res.status(401).json(AUTH_ERROR);
    }

    // 登录成功 — 重置失败计数
    db.prepare('UPDATE users SET failed_attempts = 0, locked_until = NULL WHERE id = ?').run(user.id);

    const token = sign({ id: user.id, username: user.username, email: user.email, role: user.role });
    const expiresAt = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();

    res.json({ token, expiresAt, user: stripPassword(user) });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

module.exports = router;
