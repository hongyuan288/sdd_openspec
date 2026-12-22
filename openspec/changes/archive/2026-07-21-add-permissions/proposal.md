# Proposal: 添加权限控制

## Intent
为 Team KB 添加基于角色的权限控制（RBAC），区分管理员和普通用户的权限。

## Scope
- requireRole 中间件（admin/user）
- requireOwner 中间件（验证资源归属）
- 文章 API 添加权限检查
- 前端添加 RoleGuard 组件（隐藏无权限的按钮）

## Non-Scope
- 细粒度操作权限（下一个 Change）
- 权限管理后台界面（下一个 Change）
