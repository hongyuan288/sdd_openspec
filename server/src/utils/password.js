/**
 * 密码哈希工具模块 — bcryptjs 加密与比对
 * 使用 12 轮 salt rounds
 */
const bcrypt = require('bcryptjs');

const SALT_ROUNDS = 12;

/**
 * 对明文密码进行 bcrypt 哈希
 * @param {string} password — 明文密码
 * @returns {Promise<string>} bcrypt hash
 */
async function hash(password) {
  return bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * 比对明文密码与 bcrypt hash
 * @param {string} password — 明文密码
 * @param {string} hash — bcrypt hash
 * @returns {Promise<boolean>}
 */
async function compare(password, hash) {
  return bcrypt.compare(password, hash);
}

module.exports = { hash, compare };
