# Design: 文章 CRUD

## Context
Team KB 已有用户认证和项目骨架。需要添加文章的创建、读取、更新和删除功能。
数据库已有 articles 表（server/src/db/init.js）。

## Goals / Non-Goals

**Goals:**
- 文章 CRUD API（RESTful）
- 文章状态管理（draft → published → archived）
- 前端文章列表、详情、编辑页面

**Non-Goals:**
- 文章评论功能（后续 Change）
- 文章标签/分类（后续 Change）

## Decisions

### Decision: RESTful API 设计
**选择**: 标准 REST 端点
- GET    /api/v1/articles        — 文章列表
- GET    /api/v1/articles/:id    — 文章详情
- POST   /api/v1/articles        — 创建文章
- PUT    /api/v1/articles/:id    — 更新文章
- DELETE /api/v1/articles/:id    — 删除文章

**理由**: REST 模式团队熟悉，Express 原生支持，无需额外依赖。

### Decision: 前端组件树
**选择**: 按页面和功能拆分组件
- ArticleList（列表页）→ ArticleCard（列表项）
- ArticleEditor（编辑页）
- ArticleDetail（详情页）

### Decision: 文章状态管理
**选择**: draft → published → archived 三态流转
用户可编辑草稿状态的文章，已发布文章需要先撤回才能编辑。

## Data Flow

用户点击"发布" → ArticleEditor 收集 title + content
→ api/articles.js createArticle() 发送 POST /api/v1/articles
→ auth 中间件验证 JWT → articles 路由 → model.create()
→ SQLite INSERT → 响应 201 + 文章数据 → 跳转详情页

## Risks / Trade-offs

- [风险] 大文章（>100KB）的存储和传输性能 → 后续考虑分页和懒加载
- [风险] Markdown 内容 XSS 防护 → 前端渲染时做 HTML 转义
- [权衡] 三态流转 vs 自由编辑 → 选择三态，语义清晰但多一步操作
