/**
 * RoleGuard — 根据角色显示/隐藏子组件
 * 用法: <RoleGuard role="admin"><AdminButton /></RoleGuard>
 */
import { useAuth } from '../contexts/AuthContext';

export default function RoleGuard({ role, children }) {
  const { user } = useAuth();
  if (!user) return null;
  if (role && user.role !== role) return null;
  return children;
}
