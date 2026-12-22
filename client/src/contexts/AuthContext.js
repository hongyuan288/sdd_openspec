/**
 * AuthContext — 认证状态管理
 * 提供 login / register / logout 方法，通过 localStorage 持久化 token
 */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3001/api/v1';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // 启动时从 localStorage 恢复状态
  useEffect(() => {
    const saved = localStorage.getItem('auth');
    if (saved) {
      try {
        const { token: savedToken, user: savedUser } = JSON.parse(saved);
        setToken(savedToken);
        setUser(savedUser);
        axios.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`;
      } catch {
        localStorage.removeItem('auth');
      }
    }
    setLoading(false);
  }, []);

  const persist = useCallback((newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('auth', JSON.stringify({ token: newToken, user: newUser }));
    axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
  }, []);

  const login = useCallback(async (email, password) => {
    const { data } = await axios.post(`${API_BASE}/auth/login`, { email, password });
    persist(data.token, data.user);
    return data;
  }, [persist]);

  const register = useCallback(async (username, email, password) => {
    const { data } = await axios.post(`${API_BASE}/auth/register`, { username, email, password });
    persist(data.token, data.user);
    return data;
  }, [persist]);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('auth');
    delete axios.defaults.headers.common['Authorization'];
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
