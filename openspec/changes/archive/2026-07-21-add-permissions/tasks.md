# Tasks

## 1. 后端中间件
- [x] 1.1 创建 requireRole 中间件 — server/src/middleware/requireRole.js（admin/user 两级）
- [x] 1.2 创建 requireOwner 中间件 — server/src/middleware/requireOwner.js（验证资源归属）
- [x] 1.3 给文章路由添加权限检查 — server/src/routes/articles.js

## 2. 前端权限控制
- [x] 2.1 创建 RoleGuard 组件 — client/src/components/RoleGuard.js
- [x] 2.2 根据角色隐藏/显示操作按钮 — 管理员可见所有操作，普通用户仅见自己的
- [x] 2.3 未登录用户访问文章页面时重定向到登录页
