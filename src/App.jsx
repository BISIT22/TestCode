import Home from './pages/Home';

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './features/auth/context/AuthContext';
import Layout from './components/Layout';
import AuthForm from './features/auth/components/AuthForm';
import Admin from './pages/Admin';
import Manager from './pages/Manager';
import Profile from './pages/Profile';
import Unauthorized from './pages/Unauthorized';
import { ProtectedRoute } from './components/ProtectedRoute';

/**
 * Корневой компонент приложения.
 * Оборачивает все приложение в AuthProvider для доступа к контексту аутентификации
 * и настраивает маршрутизацию с помощью React Router.
 */
function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<AuthForm />} />
            <Route path="admin" element={<ProtectedRoute allowedRoles={['admin']}><Admin /></ProtectedRoute>} />
            <Route path="manager" element={<ProtectedRoute allowedRoles={['manager']}><Manager /></ProtectedRoute>} />
            <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="unauthorized" element={<Unauthorized />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
