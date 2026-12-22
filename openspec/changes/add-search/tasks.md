# Tasks

## 1. 数据库
- [ ] 1.1 创建 articles_fts 虚拟表 — server/src/db/init.js（FTS5 全文索引）
- [ ] 1.2 添加 INSERT/UPDATE/DELETE 触发器 — server/src/db/init.js（同步索引）

## 2. 后端 API
- [ ] 2.1 创建搜索路由 — server/src/routes/search.js（GET /api/v1/search?q=keyword）
- [ ] 2.2 实现 FTS5 查询和结果高亮 — 使用 snippet() 函数
- [ ] 2.3 添加搜索路由到 Express app — server/src/index.js

## 3. 前端组件
- [ ] 3.1 创建 SearchBar 组件 — client/src/components/SearchBar.js（输入框 + 300ms 防抖）
- [ ] 3.2 创建 SearchResults 组件 — client/src/components/SearchResults.js（结果列表 + 高亮展示）
- [ ] 3.3 在 Header 中集成搜索入口 — client/src/components/Header.js
