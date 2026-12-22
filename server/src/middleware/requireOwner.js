/**
 * requireOwner 中间件 — 验证资源归属（admin 或所有者）
 * 用法: router.delete('/:id', requireOwner((req) => article.findById(req.params.id)), handler)
 *
 * getResource(req) 返回资源对象（必须有 author_id 字段），返回 null 表示不存在
 */
function requireOwner(getResource) {
  return (req, res, next) => {
    const resource = getResource(req);
    if (!resource) {
      return res.status(404).json({ error: '资源不存在' });
    }

    // admin 拥有所有权限
    if (req.user.role === 'admin') {
      req.resource = resource;
      return next();
    }

    // 检查是否为资源所有者
    if (resource.author_id !== req.user.id) {
      return res.status(403).json({ error: '无权操作他人的资源' });
    }

    // 挂载资源到 req 上，避免路由内重复查询
    req.resource = resource;
    next();
  };
}

module.exports = requireOwner;
