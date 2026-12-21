/**
 * Team KB Server — Express 应用入口
 * OpenSpec 规范驱动开发实战 — 第 3 章项目骨架
 */
const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDB } = require('./db/init');

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(express.json());

// 初始化数据库
initDB();

// 基础路由
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// TODO: 各模块路由将在后续章节中添加
// - /api/v1/auth       (第4章 — 用户认证)
// - /api/v1/articles   (第5章 — 文章 CRUD)
// - /api/v1/search     (第6章 — 全文搜索)
// - /api/v1/admin      (第8章 — 权限控制)

app.listen(PORT, () => {
  console.log(`Team KB Server running on http://localhost:${PORT}`);
});
