# Delta for Auth

## Purpose
用户认证与会话管理。覆盖注册、登录、token 验证。
不包括第三方登录和密码重置（后续 Change 添加）。

## ADDED Requirements

### Requirement: 用户注册
系统 SHALL 接受邮箱（符合 RFC 5322）、用户名（2-20 位中文/英文/数字）
和密码（8-64 位），创建用户记录并返回 JWT token。

#### Scenario: 注册成功
- GIVEN 邮箱 "alice@example.com" 和用户名 "alice" 均未被占用
- WHEN alice 提交注册信息（用户名 "alice"，邮箱 "alice@example.com"，密码 "securePass123"）
- THEN 系统创建用户记录
- AND 返回 201 Created
- AND 响应体包含 JWT token 和用户基本信息（id, username, email, role）
- AND 密码以 bcrypt hash 存储，不返回密码字段

#### Scenario: 邮箱已被占用
- GIVEN 邮箱 "alice@example.com" 已被用户 alice 注册
- WHEN 新用户 bob 尝试使用 alice@example.com 注册
- THEN 系统返回 409 Conflict
- AND 错误信息为 "该邮箱已被注册，请直接登录或使用其他邮箱"

#### Scenario: 密码不符合长度要求
- GIVEN 邮箱 "test@example.com" 未被占用
- WHEN 用户提交密码 "123"（少于 8 位）
- THEN 系统返回 422 Unprocessable Entity
- AND 错误信息说明密码长度要求为 8-64 位

#### Scenario: 邮箱格式无效
- GIVEN 无前置条件
- WHEN 用户提交邮箱 "not-an-email"
- THEN 系统返回 422 Unprocessable Entity
- AND 错误信息为 "邮箱格式无效"

#### Scenario: 密码达到最大长度
- GIVEN 邮箱 "test@example.com" 未被占用
- WHEN 用户提交 64 位密码
- THEN 系统正常创建用户
- AND 返回 201 Created

#### Scenario: 用户名包含非法字符
- GIVEN 邮箱 "test@example.com" 未被占用
- WHEN 用户提交用户名 "<script>alert(1)</script>"
- THEN 系统返回 422 Unprocessable Entity
- AND 错误信息为 "用户名只能包含中文、英文、数字和下划线"

### Requirement: 用户登录
系统 SHALL 接受邮箱和密码，验证通过后返回 JWT token（有效期 2 小时）。
连续 5 次验证失败后 SHALL 临时锁定账号 15 分钟。

#### Scenario: 登录成功
- GIVEN 用户 "alice@example.com" 已注册，密码为 "securePass123"
- WHEN alice 提交邮箱 "alice@example.com" 和密码 "securePass123"
- THEN 系统返回 200 OK
- AND 响应体包含 JWT token、token 过期时间和用户基本信息
- AND 登录失败计数重置为 0

#### Scenario: 密码错误
- GIVEN 用户 "alice@example.com" 已注册
- WHEN alice 提交正确邮箱但错误密码
- THEN 系统返回 401 Unauthorized
- AND 错误信息为 "邮箱或密码错误"
- AND 不给攻击者区分"用户不存在"和"密码错误"

#### Scenario: 用户不存在
- GIVEN 邮箱 "ghost@example.com" 未注册
- WHEN 用户尝试以 ghost@example.com 登录
- THEN 系统返回 401 Unauthorized
- AND 错误信息为 "邮箱或密码错误"
- AND 与密码错误的返回完全一致（防止用户名枚举攻击）

#### Scenario: 连续失败导致锁定
- GIVEN 用户 "alice@example.com" 已注册，当前未被锁定
- WHEN alice 连续 5 次提交错误密码
- THEN 系统返回 429 Too Many Requests
- AND 错误信息为 "登录尝试次数过多，请 15 分钟后重试"
- AND 账号在 15 分钟内无法登录（即使密码正确）
- AND 15 分钟后锁定自动解除
