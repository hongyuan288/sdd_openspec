/**
 * SearchBar — 搜索输入框（300ms 防抖，Enter 或点击搜索触发）
 */
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SearchBar() {
  const [value, setValue] = useState('');
  const timer = useRef(null);
  const navigate = useNavigate();

  const search = (q) => {
    const trimmed = q.trim();
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  };

  const handleChange = (e) => {
    setValue(e.target.value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      // 防抖后不自动跳转，等用户按 Enter
    }, 300);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    clearTimeout(timer.current);
    search(value);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="搜索文章..."
        className="search-input"
      />
    </form>
  );
}
