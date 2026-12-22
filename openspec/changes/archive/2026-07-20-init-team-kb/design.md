# Design: 初始化 Team KB 项目

## Context
Team KB 是一个全新的项目，需要从零搭建前后端开发环境。项目定位为团队知识库管理系统，后续将逐步添加认证、文章管理、搜索等功能。

## Goals / Non-Goals

**Goals:**
- React 18 前端项目脚手架
- Node.js/Express 后端项目骨架
- SQLite 数据库初始化
- 基础项目配置（.gitignore、README、concurrently 脚本）

**Non-Goals:**
- 具体业务功能（用户认证、文章管理等在后续 Change 实现）
- CI/CD 配置
- Docker 容器化

## Decisions

### Decision: React 18 + Create React App
**选择**: React 18，使用 Create React App 脚手架
**理由**: 团队熟悉 React 生态，CRA 零配置起步，后续可自由扩展
**替代方案**: Vue（团队不熟悉）、Next.js（SSR 过度设计）

### Decision: SQLite over PostgreSQL
**选择**: SQLite（better-sqlite3）
**理由**: 零配置，无需单独数据库服务，适合开发和轻量部署
**替代方案**: PostgreSQL（功能强但需要单独安装和运维）

### Decision: concurrently 管理前后端启动
**选择**: 使用 concurrently 包同时启动前后端
**理由**: 一个 `npm run dev` 即可启动全部服务，开发体验好
