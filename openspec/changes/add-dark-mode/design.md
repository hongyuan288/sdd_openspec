# Design: 暗色模式

## Context
Team KB 目前仅支持亮色主题。需要添加暗色模式支持，允许用户在亮色和暗色之间切换。
项目前端使用 React 18，全局样式在 globals.css 中定义。

## Goals / Non-Goals

**Goals:**
- 亮色/暗色两套 CSS 自定义属性
- ThemeContext 管理主题状态
- 主题偏好持久化到 localStorage
- 系统偏好自动检测（prefers-color-scheme）

**Non-Goals:**
- 自定义主题颜色（如蓝主题、绿主题）
- 定时自动切换（如夜间自动切换暗色）

## Decisions

### Decision: CSS Custom Properties over CSS-in-JS
**选择**: CSS 自定义属性（CSS Variables）
**理由**: 运行时切换无需重新渲染组件，浏览器原生支持，零运行时开销
**替代方案**: CSS-in-JS（需要额外库，增加 bundle size）、Tailwind dark:（需要额外配置）

### Decision: React Context over Redux
**选择**: React Context（ThemeContext）
**理由**: 主题状态是简单的二元状态（亮/暗），不需要 Redux 的状态管理能力
**替代方案**: Redux — 对简单的主题切换来说过度设计
