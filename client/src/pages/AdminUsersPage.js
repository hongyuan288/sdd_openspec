/**
 * AdminUsers — 管理员用户列表
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3001/api/v1';

const ROLE_LABELS = { admin: '管理员', user: '用户' };

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`${API_BASE}/admin/users`)
      .then(({ data }) => setUsers(data))
      .catch((err) => setError(err.response?.data?.error || '加载失败'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="auth-loading">加载中...</div>;

  return (
    <div>
      <Link to="/articles" className="back-link">← 返回文章列表</Link>
      <h2 style={{ marginTop: 12, marginBottom: 20 }}>用户管理</h2>

      {error && <div className="auth-error">{error}</div>}

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>用户名</th>
            <th>邮箱</th>
            <th>角色</th>
            <th>注册时间</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{ROLE_LABELS[u.role] || u.role}</td>
              <td>{new Date(u.created_at).toLocaleString('zh-CN')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
