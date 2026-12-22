# Design: 全文搜索

## Context
Team KB 已实现文章 CRUD 和用户认证。需要为文章添加全文搜索功能，
支持按标题和内容搜索，结果按相关度排序。

## Decisions

### Decision: SQLite FTS5 over LIKE
**选择**: SQLite FTS5 全文搜索
**理由**: 当前文章量 < 10000，FTS5 延迟 < 10ms；无需引入外部依赖
**替代方案**: LIKE 查询（大数据量性能差）、Elasticsearch（过度设计、运维复杂）

### Decision: 搜索 API 设计
**选择**: GET /api/v1/search?q=keyword
**理由**: RESTful 语义，GET 方法可缓存

## Risks / Trade-offs

- [风险] FTS5 对中文分词支持有限 → 先实现 LIKE 降级方案，后续可引入 jieba 分词
- [风险] 大量搜索请求可能影响性能 → 添加 rate limiting（express-rate-limit，每分钟 30 次）

## Data Flow
浏览器 → SearchBar（300ms 防抖）→ GET /api/v1/search?q=keyword → FTS5 MATCH → 返回 JSON（含高亮片段）
