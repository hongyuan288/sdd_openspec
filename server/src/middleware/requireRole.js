/**
 * requireRole 中间件 — 验证用户角色
 * 用法: router.delete('/:id', requireRole('admin'), handler)
 */
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: '未提供认证凭证' });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: '权限不足，需要 ' + roles.join(' / ') + ' 角色' });
    }
    next();
  };
}

module.exports = requireRole;
