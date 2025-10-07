import React from 'react';
import styles from '../../../styles/AuthForm.module.css';
import { useAuthForm } from '../hooks/useAuthForm';

/**
 * Презентационный компонент для формы входа.
 * Не содержит в себе логики, а только получает данные и колбэки из хука useAuthForm.
 * Такой подход (разделение логики и представления) соответствует современным практикам React.
 */
const AuthForm = () => {
  const {
    email,
    password,
    error,
    setEmail,
    setPassword,
    handleSubmit,
  } = useAuthForm();

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>Вход</h2>
      {error && <p className={styles.error}>{error}</p>}
      <input
        type="email"
        placeholder="Email"
        className={styles.input}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Пароль"
        className={styles.input}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit" className={styles.button}>Войти</button>
    </form>
  );
};

export default AuthForm;
