/**
 * Team KB Client — React 应用入口
 * OpenSpec 规范驱动开发实战 — 第 3 章项目骨架
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
