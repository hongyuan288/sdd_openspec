/**
 * 文章 API — axios 封装
 */
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3001/api/v1';

export function getArticles(params = {}) {
  return axios.get(`${API_BASE}/articles`, { params }).then((r) => r.data);
}

export function getArticle(id) {
  return axios.get(`${API_BASE}/articles/${id}`).then((r) => r.data);
}

export function createArticle(data) {
  return axios.post(`${API_BASE}/articles`, data).then((r) => r.data);
}

export function updateArticle(id, data) {
  return axios.put(`${API_BASE}/articles/${id}`, data).then((r) => r.data);
}

export function deleteArticle(id) {
  return axios.delete(`${API_BASE}/articles/${id}`);
}
