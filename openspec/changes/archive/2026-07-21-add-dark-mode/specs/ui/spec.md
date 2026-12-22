# Delta for UI
## ADDED Requirements
### Requirement: 暗色模式切换
系统 SHALL 支持亮色和暗色主题切换，偏好保存到 localStorage。

#### Scenario: 手动切换
- GIVEN 用户当前使用亮色主题
- WHEN 用户点击 Header 中的主题切换按钮
- THEN 页面立即切换到暗色主题
- AND 切换无闪烁和延迟

#### Scenario: 主题偏好持久化
- GIVEN 用户上次选择了暗色主题
- WHEN 用户重新打开页面
- THEN 页面自动应用暗色主题
- AND 无需用户再次手动切换

## MODIFIED Requirements
### Requirement: 导航栏样式
系统 SHALL 在亮色和暗色主题下使用不同的导航栏配色方案。
亮色: 白色背景 #FFF 深色文字 #333。
暗色: 深色背景 #1A1A2E 浅色文字 #E0E0E0。
（此前仅支持亮色导航栏）

#### Scenario: 亮色主题导航栏
- GIVEN 当前为亮色主题
- WHEN 页面渲染导航栏
- THEN 导航栏背景为 #FFF，文字颜色为 #333

#### Scenario: 暗色主题导航栏
- GIVEN 当前为暗色主题
- WHEN 页面渲染导航栏
- THEN 导航栏背景为 #1A1A2E，文字颜色为 #E0E0E0

## REMOVED Requirements
### Requirement: 固定亮色主题
**原因**: 用户需求变更，需支持暗色模式。
**迁移方案**: 首次打开时默认使用亮色，用户可在设置中切换。
