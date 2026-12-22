# Proposal: 添加暗色模式

## Intent
为 Team KB 添加暗色模式切换功能，允许用户在亮色和暗色主题之间切换，偏好保存到 localStorage。

## Scope
- 亮色/暗色两套 CSS 自定义属性
- ThemeContext 管理主题状态
- 主题偏好持久化到 localStorage
- 系统偏好自动检测（prefers-color-scheme）

## Non-Scope
- 自定义主题颜色（如蓝主题、绿主题）
- 定时自动切换（如夜间自动切换暗色）
