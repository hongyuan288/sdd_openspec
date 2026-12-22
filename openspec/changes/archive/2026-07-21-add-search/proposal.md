# Proposal: 添加全文搜索功能

## Intent
为 Team KB 添加全文搜索功能，支持按标题和内容搜索文章。

## Scope
- 搜索 API（GET /api/v1/search）
- 搜索结果按相关度排序
- 搜索关键词高亮显示
- SQLite FTS5 全文索引

## Non-Scope
- 拼音搜索、同义词扩展（后续 Change）
- Elasticsearch 等外部搜索引擎
