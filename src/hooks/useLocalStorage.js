import { useState } from 'react';

/**
 * Кастомный хук для синхронизации состояния с localStorage.
 * @param {string} key - Ключ для localStorage.
 * @param {*} initialValue - Начальное значение, если в localStorage ничего нет.
 * @returns {[*, function]} - Кортеж из значения и функции для его обновления.
 */
export const useLocalStorage = (key, initialValue) => {
  // Используем функцию в useState, чтобы значение из localStorage читалось только один раз при инициализации.
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Пытаемся получить значение из localStorage.
      const item = window.localStorage.getItem(key);
      // Если значение есть, парсим его из JSON, иначе возвращаем начальное значение.
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // В случае ошибки выводим ее в консоль и возвращаем начальное значение.
      console.log(error);
      return initialValue;
    }
  });

  // Функция для обновления значения в состоянии и в localStorage.
  const setValue = (value) => {
    try {
      // Определяем значение для сохранения (позволяет использовать функцию для обновления, как в useState).
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Обновляем состояние.
      setStoredValue(valueToStore);
      // Сохраняем новое значение в localStorage.
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue];
};
