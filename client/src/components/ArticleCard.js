/**
 * ArticleCard — 文章卡片（标题、摘要、作者、时间、状态标签）
 */
import React from 'react';
import { Link } from 'react-router-dom';

const STATUS_LABELS = {
  draft: '草稿',
  published: '已发布',
  archived: '已归档',
};

export default function ArticleCard({ article }) {
  const excerpt = article.content
    ? article.content.replace(/[#*`>\-_\n\r]/g, ' ').substring(0, 120) + '...'
    : '';

  return (
    <Link to={`/articles/${article.id}`} className="article-card">
      <div className="article-card-header">
        <h3>{article.title}</h3>
        <span className={`status-tag status-${article.status}`}>
          {STATUS_LABELS[article.status] || article.status}
        </span>
      </div>
      <p className="article-card-excerpt">{excerpt}</p>
      <div className="article-card-meta">
        <span>{article.author_name || '未知'}</span>
        <span>{new Date(article.created_at).toLocaleDateString('zh-CN')}</span>
      </div>
    </Link>
  );
}
