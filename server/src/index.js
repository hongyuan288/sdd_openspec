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

// 认证模块
const authRoutes = require('./routes/auth');
app.use('/api/v1/auth', authRoutes);

// 文章模块
const articleRoutes = require('./routes/articles');
app.use('/api/v1/articles', articleRoutes);

// 搜索模块
const searchRoutes = require('./routes/search');
app.use('/api/v1/search', searchRoutes);

// 管理员模块
const adminRoutes = require('./routes/admin');
app.use('/api/v1/admin', adminRoutes);

app.listen(PORT, () => {
  console.log(`Team KB Server running on http://localhost:${PORT}`);
});
