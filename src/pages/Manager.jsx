import React from 'react';
import styles from '../styles/Page.module.css';

const Manager = () => {
  return (
    <div className={styles.contentBlock}>
      <h1 className={styles.title}>Панель менеджера</h1>
      <p className={styles.text}>Здесь находится контент, доступный менеджеру.</p>
    </div>
  );
};

export default Manager;
