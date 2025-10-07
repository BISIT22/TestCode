import React from 'react';
import { useAuth } from '../features/auth/context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  if (user) {
    return <h2>{`Добро пожаловать, ${user.role}, ${user.name}!`}</h2>;
  }

  return <h2>Добро пожаловать!</h2>;
};

export default Home;
