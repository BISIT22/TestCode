import React, { createContext, useContext, useMemo, useCallback } from 'react';
import { useLocalStorage } from '../../../hooks/useLocalStorage';

// 1. Создание контекста для доступа к данным аутентификации.
const AuthContext = createContext(null);

/**
 * Провайдер, который управляет состоянием аутентификации (данные пользователя, функции login/logout)
 * и предоставляет их всем дочерним компонентам.
 */
export const AuthProvider = ({ children }) => {
  // Используем кастомный хук для хранения данных аутентификации в localStorage.
  const [auth, setAuth] = useLocalStorage('auth', null);

  // Функция входа: создает моковый JWT и сохраняет его вместе с данными пользователя.
  // useCallback используется для мемоизации функции, чтобы она не создавалась заново при каждом рендере.
  const login = useCallback((userData) => {
    // Создаем имитацию JWT токена. В реальном приложении токен приходит с бэкенда.
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(unescape(encodeURIComponent(JSON.stringify(userData))));
    const mockToken = `${header}.${payload}`;
    
    const authData = {
      token: mockToken,
      user: userData,
    };
    setAuth(authData);
  }, [setAuth]);

  // Функция выхода: очищает данные аутентификации.
  // useCallback также используется для мемоизации.
  const logout = useCallback(() => {
    setAuth(null);
  }, [setAuth]);

  // Извлекаем объект пользователя из состояния аутентификации.
  const user = auth ? auth.user : null;

  // 3. Мемоизация объекта value, передаваемого в провайдер.
  // Это предотвращает лишние ре-рендеры дочерних компонентов, если user, login или logout не изменились.
  const value = useMemo(() => ({
    user, 
    login, 
    logout
  }), [user, login, logout]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Кастомный хук для удобного доступа к контексту аутентификации.
 */
export const useAuth = () => useContext(AuthContext);
