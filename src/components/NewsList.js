import React from 'react';

// Компонента для отображения списка новостей
const NewsList = ({ articles }) => {
  return (
    <div className="news-list">
      {/* Проходим по всем статьям и отображаем их в виде списка */}
      {articles.map((article, index) => (
        <div key={index} className="news-item">
          {/* Заголовок статьи */}
          <h3>{article.webTitle}</h3>
          
          {/* Ссылка на полную статью, открывается в новой вкладке */}
          <p>
            <a href={article.webUrl} target="_blank" rel="noopener noreferrer">
              Читать статью
            </a>
          </p>
        </div>
      ))}
    </div>
  );
};

// Экспортируем компоненту для использования в других частях приложения
export default NewsList;
