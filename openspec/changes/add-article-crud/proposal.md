# Proposal: 添加文章 CRUD

## Intent
为 Team KB 添加文章的创建、读取、更新和删除功能，支持草稿/已发布/已归档三种状态。

## Scope
- 文章 CRUD REST API（GET/POST/PUT/DELETE）
- 文章状态管理（draft → published → archived）
- 前端文章列表、详情、编辑页面
- 认证中间件保护文章 API

## Non-Scope
- 文章评论功能（后续 Change）
- 文章标签/分类（后续 Change）
- 文章导出为 PDF（后续 Change）
