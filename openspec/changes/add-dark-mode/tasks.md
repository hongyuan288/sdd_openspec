# Tasks: 暗色模式切换

## 1. 主题基础设施
- [ ] 1.1 在 globals.css 中定义 CSS 自定义属性 — client/src/styles/globals.css（亮色/暗色两套变量）
- [ ] 1.2 创建 ThemeContext — client/src/contexts/ThemeContext.js（主题状态管理 + localStorage 持久化）
- [ ] 1.3 实现系统偏好检测 — prefers-color-scheme 媒体查询

## 2. UI 组件
- [ ] 2.1 创建 ThemeToggle 组件 — client/src/components/ThemeToggle.js（亮色/暗色切换按钮）
- [ ] 2.2 在 Header 中集成 ThemeToggle — client/src/components/Header.js
- [ ] 2.3 更新现有组件使用 CSS 变量 — 替代硬编码颜色值
