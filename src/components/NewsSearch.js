import React, { useState } from 'react';

// Компонента для поиска новостей
const NewsSearch = ({ onSearch }) => {
  // Состояние для хранения поискового запроса
  const [query, setQuery] = useState('');

  // Функция для обработки поиска при нажатии на кнопку
  const handleSearch = () => {
    // Проверяем, что строка запроса не пуста (убираем лишние пробелы)
    if (query.trim()) {
      // Вызываем функцию onSearch, передавая ей запрос
      onSearch(query);
    }
  };

  return (
    <div className="news-search">
      {/* Поле для ввода поискового запроса */}
      <input 
        type="text" 
        placeholder="Введите тему, например: sport" 
        value={query} // Значение поля ввода — это текущее состояние query
        onChange={(e) => setQuery(e.target.value)} // Обновляем состояние query при изменении текста
      />
      
      {/* Кнопка для запуска поиска */}
      <button onClick={handleSearch}>Поиск</button>
    </div>
  );
};

// Экспортируем компоненту для использования в других частях приложения
export default NewsSearch;
