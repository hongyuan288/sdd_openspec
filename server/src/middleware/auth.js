/**
 * 认证中间件 — 验证 JWT Bearer token
 * 将解码后的用户信息挂载到 req.user
 */
const { verify } = require('../utils/jwt');

function verifyToken(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: '未提供认证凭证' });
  }

  const token = header.split(' ')[1];

  try {
    const decoded = verify(token);
    req.user = decoded; // { id, username, email, role, iat, exp }
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: '认证凭证已过期，请重新登录' });
    }
    return res.status(401).json({ error: '无效的认证凭证' });
  }
}

module.exports = { verifyToken };
