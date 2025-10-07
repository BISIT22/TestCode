import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../features/auth/context/AuthContext';
import styles from '../styles/Layout.module.css';

/**
 * Компонент Layout.
 * Отвечает за общую структуру страниц: навигационная панель и основное содержимое.
 * Outlet из React Router используется для рендеринга дочерних маршрутов.
 */
const Layout = () => {
  const { user, logout } = useAuth();
  const [menuActive, setMenuActive] = useState(false);

  return (
    <div className={styles.layout}>
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <Link to="/" className={styles.brand}>App</Link>
          <div className={styles.burgerMenu} onClick={() => setMenuActive(!menuActive)}>
            &#9776;
          </div>
          <ul className={`${styles.navLinks} ${menuActive ? styles.active : ''}`}>
            {user ? (
              <>
                {user.role === 'admin' && <li><Link to="/admin">Админ</Link></li>}
                {user.role === 'manager' && <li><Link to="/manager">Менеджер</Link></li>}
                <li><Link to="/profile">Профиль</Link></li>
                <li><button onClick={logout} className={styles.logoutButton}>Выйти</button></li>
              </>
            ) : (
              <li><Link to="/login">Войти</Link></li>
            )}
          </ul>
        </div>
      </nav>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
