# Tasks: 文章 CRUD 功能

## 1. 后端 — 数据层
- [x] 1.1 创建 Article 数据模型（server/src/models/article.js），含 create、findById、findAll、update、remove 五个方法
- [x] 1.2 创建文章状态验证工具（draft/published/archived 三态校验）
- [x] 1.3 添加文章表索引（author_id、status、created_at）

## 2. 后端 — API 层
- [x] 2.1 实现文章列表 API（GET /api/v1/articles），支持 ?status=published 过滤和 ?page=1&amp;limit=20 分页
- [x] 2.2 实现文章详情 API（GET /api/v1/articles/:id）（GET /api/v1/articles/:id）
- [x] 2.3 实现创建文章 API（POST /api/v1/articles），自动设置 author_id 为当前登录用户（POST /api/v1/articles），自动设置 author_id 为当前登录用户
- [x] 2.4 实现更新文章 API（PUT /api/v1/articles/:id），仅允许作者修改，已发布文章需先撤回
- [x] 2.5 实现删除文章 API（DELETE /api/v1/articles/:id），仅允许作者删除
- [x] 2.6 添加认证中间件到文章路由

## 3. 前端 — API 封装
- [x] 3.1 创建 api/articles.js（axios 封装），含 getArticles、getArticle、createArticle、updateArticle、deleteArticle

## 4. 前端 — 列表页
- [x] 4.1 创建 ArticleCard 组件（文章卡片：标题、摘要、作者、时间、状态标签）
- [x] 4.2 创建 ArticleList 页面（卡片网格布局 + 新建文章按钮）

## 5. 前端 — 详情页
- [x] 5.1 创建 ArticleDetail 页面（标题、正文、作者信息、时间）
- [x] 5.2 添加编辑和删除按钮（仅对作者可见）

## 6. 前端 — 编辑页
- [x] 6.1 创建 ArticleEditor 页面（标题输入、正文 Markdown 编辑器）
- [x] 6.2 支持新建和编辑两种模式（通过 URL 参数 /articles/new 和 /articles/:id/edit）
- [x] 6.3 添加文章状态切换（草稿 ↔ 发布）

## 7. 前端 — 路由集成
- [x] 7.1 添加文章相关路由到 React Router
- [x] 7.2 未登录用户访问文章页面时重定向到登录页
