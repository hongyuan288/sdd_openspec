# Design: 用户认证

## Context
Team KB 目前没有任何认证机制，所有 API 公开访问。需要引入 JWT 认证来保护用户数据和操作。
数据库已有 users 表（server/src/db/init.js），包含 username、email、password_hash、role 字段。

## Goals / Non-Goals

**Goals:**
- 基于 JWT 的用户注册和登录 API
- Token 有效期管理（2 小时过期）
- 登录失败锁定（5 次失败后锁定 15 分钟）
- 前端 AuthContext 管理认证状态

**Non-Goals:**
- 第三方登录（Google、GitHub OAuth）— 独立 Change
- 密码重置功能 — 独立 Change
- 角色权限控制 — 独立 Change（add-permissions）

## Decisions

### Decision 1: JWT over Session-based Auth
**选择**: JWT (JSON Web Token)，使用 jsonwebtoken 库
**理由**:
- 无状态，不需要服务端存储 session，适合前后端分离架构
- JWT payload 可携带 user_id 和 role，后续权限检查无需额外查询
- 3 人团队，无水平扩展需求，JWT 的无法主动撤销缺陷可通过短有效期缓解
**替代方案**: Session + Cookie（需要 Redis 存储 session，对 3 人团队过度设计）、OAuth 2.0（当前只需基础认证，过度设计）

### Decision 2: bcryptjs over argon2
**选择**: bcryptjs（纯 JavaScript 实现的 bcrypt）
**理由**:
- 零编译依赖，跨平台安装友好
- 12 轮 salt rounds 安全性足够
- 成熟稳定，团队熟悉
**替代方案**: argon2（理论更安全但需要编译原生模块，Windows 安装常失败）

## Risks / Trade-offs

- [风险] JWT 无法主动撤销 → 短有效期(2h) + 后续可加 refresh token
- [风险] bcrypt 计算阻塞事件循环 → 登录接口加 rate limiting
- [权衡] bcryptjs（纯 JS）比 bcrypt（C++ 原生）性能稍差 → 部署更简单
