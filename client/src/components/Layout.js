/**
 * Layout — 认证页面的外层布局（Header + 主内容区）
 */
import React from 'react';
import Header from './Header';

export default function Layout({ children }) {
  return (
    <div className="app">
      <Header />
      <main className="app-main">
        {children}
      </main>
    </div>
  );
}
