/**
 * Header — 导航栏（含主题切换按钮）
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ThemeToggle from './ThemeToggle';
import SearchBar from './SearchBar';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="app-header">
      <div className="header-left">
        <Link to="/" className="header-logo">Team KB</Link>
        <span className="header-subtitle">团队知识库管理系统</span>
      </div>
      <SearchBar />
      <div className="header-right">
        <ThemeToggle />
        {user ? (
          <>
            {user.role === 'admin' && (
              <Link to="/admin/users" className="nav-admin-link">用户管理</Link>
            )}
            <span className="nav-user">{user.username}</span>
            <button className="nav-btn" onClick={logout}>退出</button>
          </>
        ) : (
          <nav className="header-nav">
            <Link to="/login">登录</Link>
            <Link to="/register">注册</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
