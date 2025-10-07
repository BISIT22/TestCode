import { Navigate } from 'react-router-dom';
import { useAuth } from '../features/auth/context/AuthContext';

import styles from '../styles/Page.module.css';

/**
 * Компонент-обертка для защиты маршрутов.
 * Проверяет, авторизован ли пользователь и имеет ли он необходимые права доступа.
 * Если нет — перенаправляет на страницу входа или на страницу "Доступ запрещен".
 */
export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return <div className={styles.pageContainer}>{children}</div>;
};
