# Search

## Purpose
全文搜索功能。支持按标题和内容搜索已发布文章，FTS5 引擎优先，中文触发 LIKE 降级。

## Requirements

### Requirement: 文章搜索
系统 SHALL 接受搜索关键词，按标题和内容进行全文搜索，返回匹配结果。

#### Scenario: 搜索匹配成功
- GIVEN 系统中有文章 "React 入门" 和 "Node.js 指南"
- WHEN 用户搜索 "React"
- THEN 返回标题或内容包含 "React" 的文章
- AND 结果按相关度排序

#### Scenario: 结果按相关度排序
- GIVEN 系统中有文章 A"React 入门教程"（标题精确匹配）、B"React 高级指南"（标题部分匹配）、C"前端框架对比"（仅正文提及 React）
- WHEN 用户搜索 "React"
- THEN 返回顺序为 A → B → C
- AND A 排在 B 前面（标题精确匹配优先）

#### Scenario: 空搜索
- GIVEN 无前置条件
- WHEN 用户提交空搜索词
- THEN 返回 400 Bad Request
- AND 错误信息为 "搜索关键词不能为空"

#### Scenario: 无匹配结果
- GIVEN 系统中有文章 "React 入门"
- WHEN 用户搜索 "Python"
- THEN 返回空结果数组
- AND 状态码为 200 OK

### Requirement: 搜索结果高亮
系统 SHALL 在返回的搜索结果中使用 `<mark>` 标签高亮匹配的关键词。

#### Scenario: 标题匹配高亮
- GIVEN 系统中有文章 "React 入门教程"
- WHEN 用户搜索 "React"
- THEN 返回结果中标题的 "React" 被 `<mark>React</mark>` 包裹

#### Scenario: 正文匹配高亮
- GIVEN 系统中有文章 "React 入门"
- WHEN 用户搜索 "组件"
- THEN 返回结果中正文片段里的 "组件" 被 `<mark>组件</mark>` 包裹

### Requirement: 搜索频率限制
系统 SHALL 对搜索接口进行频率限制，同一 IP 每分钟最多请求 30 次。

#### Scenario: 正常频率搜索
- GIVEN 用户 alice 已登录
- WHEN alice 在一分钟内发起 25 次搜索请求
- THEN 所有请求均正常返回结果

#### Scenario: 超频率限制
- GIVEN 用户 alice 已登录
- WHEN alice 在一分钟内发起第 31 次搜索请求
- THEN 系统返回 429 Too Many Requests
- AND 错误信息为 "请求过于频繁，请稍后再试"
