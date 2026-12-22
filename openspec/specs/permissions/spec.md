# Permissions

## Purpose
基于角色的权限控制（RBAC）。admin 可以管理所有文章和用户，user 只能操作自己的资源。

## Requirements

### Requirement: 角色权限控制
系统 SHALL 基于用户角色限制操作权限。admin 可以管理所有文章和用户，user 只能操作自己的文章。

#### Scenario: admin 管理所有文章
- GIVEN 用户 admin_user 拥有 admin 角色
- WHEN admin_user 请求删除其他用户的文章
- THEN 系统允许操作，返回 204 No Content

#### Scenario: admin 管理所有用户
- GIVEN 用户 admin_user 拥有 admin 角色
- WHEN admin_user 请求查看所有用户列表
- THEN 系统返回用户列表和每个用户的角色信息

#### Scenario: user 不能操作他人文章
- GIVEN 用户 alice 拥有 user 角色
- WHEN alice 请求删除 bob 的文章
- THEN 系统返回 403 Forbidden

#### Scenario: user 不能管理用户
- GIVEN 用户 alice 拥有 user 角色
- WHEN alice 请求查看其他用户的信息
- THEN 系统返回 403 Forbidden

#### Scenario: 未登录用户无权操作
- GIVEN 用户未登录
- WHEN 用户请求创建文章
- THEN 系统返回 401 Unauthorized

### Requirement: 资源归属控制
系统 SHALL 确保用户只能操作自己的资源。文章作者可以编辑和删除自己的文章，但不能操作他人的文章。

#### Scenario: 作者可以修改自己的文章
- GIVEN 用户 alice 是文章 "React 入门" 的作者
- WHEN alice 修改 "React 入门" 的标题
- THEN 系统返回 200 OK，文章标题更新成功

#### Scenario: 非作者不能修改他人文章
- GIVEN 用户 bob 不是文章 "React 入门" 的作者
- WHEN bob 尝试修改 "React 入门" 的标题
- THEN 系统返回 403 Forbidden
