/**
 * JWT 工具模块 — 签发、验证、解码
 * 使用 jsonwebtoken 库，token 有效期 2 小时
 */
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'team-kb-dev-secret-change-in-production';
const JWT_EXPIRES_IN = '2h';

/**
 * 签发 JWT token
 * @param {object} payload — 至少包含 { id, username, email, role }
 * @returns {string} signed JWT token
 */
function sign(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

/**
 * 验证 JWT token
 * @param {string} token
 * @returns {object} decoded payload
 * @throws {jwt.JsonWebTokenError|jwt.TokenExpiredError}
 */
function verify(token) {
  return jwt.verify(token, JWT_SECRET);
}

/**
 * 解码 JWT token（不验证签名和过期时间）
 * @param {string} token
 * @returns {object|null} decoded payload or null
 */
function decode(token) {
  return jwt.decode(token);
}

module.exports = { sign, verify, decode };
