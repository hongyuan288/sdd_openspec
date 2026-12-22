/**
 * SearchResults — 搜索结果页
 */
import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3001/api/v1';

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!q.trim()) {
      setError('搜索关键词不能为空');
      return;
    }
    setLoading(true);
    setError('');
    axios.get(`${API_BASE}/search`, { params: { q } })
      .then(({ data }) => setResults(data.results))
      .catch((err) => setError(err.response?.data?.error || '搜索失败'))
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <div>
      <Link to="/articles" className="back-link">← 返回文章列表</Link>
      <h2 style={{ marginTop: 12, marginBottom: 20 }}>搜索: {q}</h2>

      {loading && <p className="auth-loading">搜索中...</p>}
      {error && <div className="auth-error">{error}</div>}

      {!loading && !error && results.length === 0 && (
        <p className="empty-hint">未找到匹配的文章。</p>
      )}

      <div className="search-results">
        {results.map((r) => (
          <Link to={`/articles/${r.id}`} key={r.id} className="search-result-item">
            <h3
              dangerouslySetInnerHTML={{
                __html: r.title_highlight || r.title,
              }}
            />
            <p
              className="search-snippet"
              dangerouslySetInnerHTML={{
                __html: r.content_highlight || r.content.substring(0, 200),
              }}
            />
            <div className="article-card-meta">
              <span>{r.author_name}</span>
              <span>{new Date(r.created_at).toLocaleDateString('zh-CN')}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
