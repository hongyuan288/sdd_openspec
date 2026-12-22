# Proposal: 添加用户认证

## Intent
为 Team KB 添加基于 JWT 的用户注册和登录功能。

## Scope
- 用户注册 API（POST /api/v1/auth/register）
- 用户登录 API（POST /api/v1/auth/login）
- JWT token 签发和验证
- 登录失败锁定（5 次失败后锁定 15 分钟）
- 前端 AuthContext 管理认证状态

## Non-Scope
- 第三方登录（Google、GitHub OAuth）— 后续 Change
- 密码重置功能 — 后续 Change
- 角色权限控制 — 单独 Change（add-permissions）
