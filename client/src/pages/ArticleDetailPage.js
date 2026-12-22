/**
 * ArticleDetail — 文章详情页（标题、正文、作者、时间）
 * 作者可见编辑和删除按钮
 */
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { marked } from 'marked';
import { useAuth } from '../contexts/AuthContext';
import { getArticle, deleteArticle } from '../api/articles';

const STATUS_LABELS = { draft: '草稿', published: '已发布', archived: '已归档' };

export default function ArticleDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getArticle(id)
      .then(setArticle)
      .catch((err) => setError(err.response?.data?.error || '加载失败'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('确定要删除这篇文章吗？')) return;
    try {
      await deleteArticle(id);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || '删除失败');
    }
  };

  const isAuthor = user && article && user.id === article.author_id;
  const isAdmin = user && user.role === 'admin';
  const canEdit = isAuthor || isAdmin;

  const htmlContent = useMemo(
    () => (article ? marked.parse(article.content || '', { gfm: true, breaks: true }) : ''),
    [article]
  );

  if (loading) return <div className="auth-loading">加载中...</div>;
  if (error) return <div className="auth-error">{error}</div>;
  if (!article) return <div className="auth-error">文章不存在</div>;

  return (
    <div className="article-detail">
      <div className="article-detail-header">
        <Link to="/" className="back-link">← 返回列表</Link>
        <span className={`status-tag status-${article.status}`}>
          {STATUS_LABELS[article.status]}
        </span>
      </div>

      <h1>{article.title}</h1>

      <div className="article-meta">
        <span>作者：{article.author_name}</span>
        <span>创建于 {new Date(article.created_at).toLocaleString('zh-CN')}</span>
        {article.updated_at !== article.created_at && (
          <span>更新于 {new Date(article.updated_at).toLocaleString('zh-CN')}</span>
        )}
      </div>

      <div
        className="article-body"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />

      {canEdit && (
        <div className="article-actions">
          {(article.status !== 'archived' || isAdmin) && (
            <Link to={`/articles/${article.id}/edit`} className="btn-primary">编辑</Link>
          )}
          <button onClick={handleDelete} className="btn-danger">删除</button>
        </div>
      )}
    </div>
  );
}
