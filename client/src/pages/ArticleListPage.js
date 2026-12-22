/**
 * ArticleList — 文章列表页（卡片网格 + 新建按钮）
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getArticles } from '../api/articles';
import ArticleCard from '../components/ArticleCard';

const FILTERS = [
  { key: 'published', label: '已发布' },
  { key: 'draft', label: '草稿' },
  { key: 'archived', label: '已归档' },
];

export default function ArticleListPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filter, setFilter] = useState('published');
  const limit = 12;

  useEffect(() => {
    setLoading(true);
    getArticles({ page, limit, status: filter })
      .then((data) => {
        setArticles(data.rows);
        setTotal(data.total);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [page, filter]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div>
      <div className="page-header">
        <h2>文章列表</h2>
        <Link to="/articles/new" className="btn-primary">新建文章</Link>
      </div>

      <div className="filter-bar">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`filter-tab ${filter === f.key ? 'active' : ''}`}
            onClick={() => { setFilter(f.key); setPage(1); }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="auth-loading">加载中...</p>
      ) : articles.length === 0 ? (
        <p className="empty-hint">还没有文章，点击"新建文章"开始吧。</p>
      ) : (
        <div className="article-grid">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)}>上一页</button>
          <span>{page} / {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>下一页</button>
        </div>
      )}
    </div>
  );
}
