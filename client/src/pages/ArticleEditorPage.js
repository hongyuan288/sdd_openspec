/**
 * ArticleEditor — 新建/编辑文章页
 * /articles/new      → 新建模式
 * /articles/:id/edit → 编辑模式（仅作者）
 */
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getArticle, createArticle, updateArticle } from '../api/articles';

export default function ArticleEditorPage() {
  const { id } = useParams(); // undefined = new, string = edit
  const isEdit = !!id;
  const { user } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState('draft');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);
  const [error, setError] = useState('');

  // 编辑模式：加载已有文章
  useEffect(() => {
    if (!isEdit) return;
    getArticle(id)
      .then((a) => {
        if (a.author_id !== user.id && user.role !== 'admin') {
          setError('无权编辑他人的文章');
          return;
        }
        setTitle(a.title);
        setContent(a.content);
        setStatus(a.status);
      })
      .catch((err) => setError(err.response?.data?.error || '加载失败'))
      .finally(() => setFetching(false));
  }, [id, isEdit, user.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('标题和正文为必填项');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const saved = isEdit
        ? await updateArticle(id, { title, content, status })
        : await createArticle({ title, content });
      navigate(`/articles/${saved.id}`);
    } catch (err) {
      setError(err.response?.data?.error || '保存失败');
    } finally {
      setLoading(false);
    }
  };

  const changeStatus = async (newStatus) => {
    try {
      const updated = await updateArticle(id, { status: newStatus });
      setStatus(updated.status);
    } catch (err) {
      setError(err.response?.data?.error || '状态变更失败');
    }
  };

  if (fetching) return <div className="auth-loading">加载中...</div>;
  if (error && isEdit && !title) return <div className="auth-error">{error}</div>;

  const isAdmin = user && user.role === 'admin';
  const archived = status === 'archived' && !isAdmin;
  const STATUS_LABELS = { draft: '草稿', published: '已发布', archived: '已归档' };

  return (
    <div>
      <div className="article-detail-header">
        <Link to={isEdit ? `/articles/${id}` : '/articles'} className="back-link">
          ← 返回
        </Link>
      </div>
      <h2>{isEdit ? '编辑文章' : '新建文章'}</h2>

      {isEdit && !archived && (
        <div className="editor-status-bar">
          <span className={`status-tag status-${status}`}>
            {STATUS_LABELS[status]}
          </span>
          {isAdmin && status === 'archived' && (
            <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>管理员可编辑</span>
          )}
          {status === 'draft' && (
            <button onClick={() => setStatus('published')} className="btn-secondary">
              发布
            </button>
          )}
          {status === 'published' && (
            <>
              <button onClick={() => changeStatus('draft')} className="btn-secondary">
                撤回为草稿
              </button>
              <button onClick={() => { if (window.confirm('归档后不可编辑，确定？')) changeStatus('archived'); }} className="btn-secondary">
                归档
              </button>
            </>
          )}
          {isAdmin && status === 'archived' && (
            <button onClick={() => changeStatus('published')} className="btn-secondary">
              取消归档
            </button>
          )}
        </div>
      )}
      {isEdit && archived && (
        <div className="editor-status-bar">
          <span className="status-tag status-archived">已归档</span>
          <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>已归档文章不可编辑</span>
        </div>
      )}

      <form className="editor-form" onSubmit={handleSubmit}>
        {error && <div className="auth-error">{error}</div>}
        <input
          type="text"
          className="editor-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="文章标题"
          required
          disabled={archived}
        />
        <textarea
          className="editor-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="文章正文（支持 Markdown）"
          rows={20}
          required
          disabled={archived}
        />
        {!archived && (
          <div className="editor-actions">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? '保存中...' : isEdit ? '更新' : '创建'}
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>
              取消
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
