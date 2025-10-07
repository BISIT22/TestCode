import React from 'react';
import styles from '../styles/Page.module.css';

const Admin = () => {
  return (
    <div className={styles.contentBlock}>
      <h1 className={styles.title}>Панель администратора</h1>
      <p className={styles.text}>Здесь находится контент, доступный только администратору.</p>
    </div>
  );
};

export default Admin;
