import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Хук, инкапсулирующий всю логику формы аутентификации.
 * Управляет состоянием полей, обработкой отправки и ошибками.
 */
export const useAuthForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); // Сбрасываем ошибку при новой попытке

    // --- Этап 1: Валидация --- 
    if (!email || !password) {
      return setError('Email и пароль не должны быть пустыми');
    }
    if (password.length < 4) {
      return setError('Пароль должен быть не менее 4 символов');
    }

    // --- Этап 2: Аутентификация --- 
    // Определяем данные пользователя на основе введенных email и пароля.
    const users = {
      'admin@test.com': { id: 1, role: 'admin', name: 'Алексей' },
      'manager@test.com': { id: 2, role: 'manager', name: 'Ангелина' },
      'user@test.com': { id: 3, role: 'user', name: 'Андрей' },
    };

    const userCredentials = users[email];

    // В реальном приложении здесь был бы запрос к API. 
    // Мы просто проверяем, совпадают ли "пароли".
    if (userCredentials && password === userCredentials.role) {
      login({ ...userCredentials, email });
      navigate('/');
    } else {
      setError('Неправильный email или пароль');
    }
  };

  return {
    email,
    password,
    error,
    setEmail,
    setPassword,
    handleSubmit,
  };
};
