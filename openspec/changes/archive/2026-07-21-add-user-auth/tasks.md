# Tasks

## 1. 后端认证模块
- [x] 1.1 创建 JWT 工具模块 — server/src/utils/jwt.js（签发、验证、解码三个函数）
- [x] 1.2 创建密码哈希工具模块 — server/src/utils/password.js（加密、比对两个函数）
- [x] 1.3 实现用户注册 API — POST /api/v1/auth/register
- [x] 1.4 实现用户登录 API — POST /api/v1/auth/login
- [x] 1.5 添加认证中间件 — server/src/middleware/auth.js（verifyToken）
- [x] 1.6 添加登录接口 rate limiting

## 2. 前端认证模块
- [x] 2.1 创建 AuthContext — client/src/contexts/AuthContext.js（认证状态管理 + localStorage 持久化）
- [x] 2.2 创建 LoginPage 组件 — client/src/pages/LoginPage.js（表单 + 错误提示）
- [x] 2.3 创建 RegisterPage 组件 — client/src/pages/RegisterPage.js
- [x] 2.4 创建 ProtectedRoute 组件 — client/src/components/ProtectedRoute.js（未登录重定向到登录页）
- [x] 2.5 在 App.js 中集成 AuthProvider 和路由

## 3. 集成与测试
- [x] 3.1 前后端联调测试（注册 → 登录 → 访问受保护 API）
- [x] 3.2 测试 token 过期后的行为
