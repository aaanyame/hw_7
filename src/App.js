import React, { useState } from 'react';
import axios from 'axios';
import NewsSearch from './components/NewsSearch';
import NewsList from './components/NewsList';
import './App.css';

// Здесь хранится API ключ для доступа к сервису новостей
const API_KEY = '9dea1c31-dc67-4889-b8ed-00caabe204dc';

// Основная компонента приложения
function App() {
  // Состояния для хранения списка новостей, текущей страницы и поискового запроса
  const [articles, setArticles] = useState([]); // Массив статей
  const [currentPage, setCurrentPage] = useState(1); // Текущая страница
  const [query, setQuery] = useState(''); // Поисковый запрос

  // Функция для загрузки новостей с API
  const fetchNews = async (searchQuery, page = 1) => {
    try {
      // Отправка запроса к API для получения новостей
      const response = await axios.get(
        `https://content.guardianapis.com/search?q=${searchQuery}&page=${page}&api-key=${API_KEY}`
      );
      // Обновление состояния с новыми статьями, запросом и номером страницы
      setArticles(response.data.response.results);
      setQuery(searchQuery);
      setCurrentPage(page);
    } catch (error) {
      // Если произошла ошибка, выводим сообщение в консоль
      console.error('Ошибка при загрузке новостей:', error);
    }
  };

  // Функция для смены страницы при клике на кнопки "Предыдущая" или "Следующая"
  const handlePageChange = (direction) => {
    const nextPage = currentPage + direction; // Вычисление новой страницы
    if (nextPage > 0) { // Проверяем, что новая страница больше 0
      fetchNews(query, nextPage); // Загружаем новости для новой страницы
    }
  };

  return (
    <div className="app">
      <h1>Новости The Guardian</h1>
      
      {/* Компонента поиска, при вводе запроса вызывается функция fetchNews */}
      <NewsSearch onSearch={(query) => fetchNews(query)} />
      
      {/* Компонента списка новостей, передаем ей данные о статьях */}
      <NewsList articles={articles} />
      
      {/* Если есть статьи, отображаем элементы управления пагинацией */}
      {articles.length > 0 && (
        <div className="pagination">
          {/* Кнопка для перехода на предыдущую страницу */}
          <button onClick={() => handlePageChange(-1)}>Предыдущая</button>
          
          {/* Текущий номер страницы */}
          <span>Страница: {currentPage}</span>
          
          {/* Кнопка для перехода на следующую страницу */}
          <button onClick={() => handlePageChange(1)}>Следующая</button>
        </div>
      )}
    </div>
  );
}

// Экспорт компоненты для использования в других частях приложения
export default App;
