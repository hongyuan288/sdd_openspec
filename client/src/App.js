/**
 * Team KB App — 根组件
 *
 * TODO: 各模块组件将在后续章节中添加
 * - AuthProvider / Login / Register    (第4章)
 * - ArticleList / ArticleEditor        (第5章)
 * - SearchBar / SearchResults          (第6章)
 * - ThemeProvider / ThemeToggle        (第4章 Delta 示例)
 * - AdminRoute / RoleGuard             (第8章)
 */
import React from 'react';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Team KB</h1>
        <p>团队知识库管理系统</p>
      </header>
      <main className="app-main">
        <p>项目已就绪。后续功能模块将按章节通过 /opsx:apply 逐步实现。</p>
        <p>参考《SDD 工程实战：用 OpenSpec 从零搭建真实项目》各章节进行操作。</p>
        <p style={{ marginTop: 16, color: '#6b7280', fontSize: 14 }}>
          后端 API 已就绪：<code>GET /api/health</code> {'→ {\"status\":\"ok\"}'}
        </p>
      </main>
    </div>
  );
}

export default App;
