import React from 'react';
import { useAuth } from '../features/auth/context/AuthContext';
import styles from '../styles/Page.module.css';

const Profile = () => {
  const { user } = useAuth();
  return (
    <div className={styles.contentBlock}>
      <h1 className={styles.title}>Профиль</h1>
      <p className={styles.text}>Имя: {user.name}</p>
      <p className={styles.text}>Email: {user.email}</p>
      <p className={styles.text}>Роль: {user.role}</p>
    </div>
  );
};

export default Profile;
