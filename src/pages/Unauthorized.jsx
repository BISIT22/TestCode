import React from 'react';

const Unauthorized = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
      <h1 style={{ color: '#ff6b6b' }}>Доступ запрещен</h1>
      <p style={{ color: '#a0a0a0' }}>У вас нет прав для просмотра этой страницы.</p>
    </div>
  );
};

export default Unauthorized;
