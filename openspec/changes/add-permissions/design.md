# Design: 权限控制

## Context
Team KB 已有用户认证和文章 CRUD 功能。目前所有已登录用户都能操作所有文章，需要引入权限控制来限制用户操作范围。
users 表已有 role 字段（'user' 或 'admin'），但未被业务逻辑使用。

## Goals / Non-Goals

**Goals:**
- requireRole 中间件（admin/user）
- requireOwner 中间件（验证资源归属）
- 文章 API 添加权限检查
- 前端按钮根据角色显示/隐藏

**Non-Goals:**
- 细粒度操作权限（编辑和删除分离）— 后续 Change
- 权限管理后台界面 — 后续 Change
- ABAC（基于属性的访问控制）— 过度设计

## Decisions

### Decision: RBAC over ABAC
**选择**: RBAC (Role-Based Access Control)
**理由**: 当前只有 admin/user 两种角色，RBAC 实现简单、够用。已有 role 字段，基础设施就绪。
**替代方案**: ABAC — 灵活但引入策略引擎，对当前需求过度设计

### Decision: 中间件模式 over 路由内联检查
**选择**: 独立的 requireRole 和 requireOwner 中间件
**理由**: 可组合、可测试、可复用。`router.delete('/:id', auth, requireRole('admin'), handler)` 语义清晰
**替代方案**: 在路由处理函数内手动检查 — 代码分散，容易遗漏

## Data Flow
请求 → auth 中间件（验证 JWT，注入 req.user）
→ requireRole 中间件（检查 role 字段）
→ requireOwner 中间件（检查资源归属）
→ 路由处理

## Risks / Trade-offs

- [风险] 当前仅支持两种角色，后续扩展需要改代码 → 如果角色增加到 5+，考虑引入角色表
- [权衡] admin 硬编码为字符串 vs 数据库查角色表 → 当前选择硬编码，简单但灵活性低
