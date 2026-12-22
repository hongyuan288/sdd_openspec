# Articles

## Purpose
文章管理功能。覆盖文章的创建、列表、详情、更新和删除。
支持 draft → published → archived 三态流转。

## Requirements

### Requirement: 文章创建
系统 SHALL 允许已登录用户创建文章，文章状态默认为 draft。

#### Scenario: 创建草稿文章
- GIVEN 用户 alice 已登录
- WHEN alice 提交文章标题和内容
- THEN 系统创建文章记录，返回 201 Created
- AND 文章状态为 draft
- AND 作者为当前登录用户

#### Scenario: 未登录无法创建
- GIVEN 用户未登录
- WHEN 用户尝试创建文章
- THEN 系统返回 401 Unauthorized

### Requirement: 文章列表
系统 SHALL 支持按状态过滤文章列表，默认返回已发布的文章。

#### Scenario: 查看已发布文章列表
- GIVEN 系统中有已发布文章
- WHEN 用户请求 GET /api/v1/articles
- THEN 返回已发布文章的列表
- AND 支持分页参数 ?page=1&amp;limit=20

#### Scenario: 草稿仅作者可见
- GIVEN 用户 alice 有一篇 draft 状态的文章
- WHEN 用户 bob 请求文章列表（过滤 draft 状态）
- THEN bob 只能看到自己的草稿
- AND 看不到 alice 的草稿文章

#### Scenario: 非作者无法查看草稿详情
- GIVEN 用户 alice 有一篇 draft 状态的文章
- WHEN bob 尝试通过 GET /api/v1/articles/:id 访问该文章
- THEN 系统返回 404 Not Found
- AND 不暴露文章是否存在

### Requirement: 文章更新
系统 SHALL 允许作者修改自己的文章，已发布文章需先撤回为草稿。

#### Scenario: 作者修改草稿
- GIVEN 用户 alice 有一篇 draft 状态的文章
- WHEN alice 修改文章标题和内容
- THEN 返回 200 OK，文章更新成功

#### Scenario: 非作者无法修改
- GIVEN 用户 bob 不是文章作者
- WHEN bob 尝试修改 alice 的文章
- THEN 系统返回 403 Forbidden

#### Scenario: 已归档文章不可编辑
- GIVEN 用户 alice 有一篇 archived 状态的文章
- WHEN alice 尝试编辑该文章
- THEN 系统返回 422 Unprocessable Entity
- AND 错误信息为 "已归档文章不可修改"

### Requirement: 文章删除
系统 SHALL 允许作者删除自己的文章，同步清理关联数据。

#### Scenario: 作者删除文章
- GIVEN 用户 alice 是文章作者
- WHEN alice 发送 DELETE /api/v1/articles/:id
- THEN 返回 204 No Content
- AND 文章及其评论同步删除
