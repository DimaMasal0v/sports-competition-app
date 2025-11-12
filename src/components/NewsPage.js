import React, { useState, useEffect } from 'react';
import newsData from '../data/news.json';

const NewsPage = () => {
  const [news, setNews] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newDiscipline, setNewDiscipline] = useState('');
  const [newTime, setNewTime] = useState('');
  const [newLocation, setNewLocation] = useState('');

  useEffect(() => {
    setNews(newsData);
  }, []);

  const handleAddNews = () => {
    if (!newTitle || !newContent || !newDiscipline || !newTime || !newLocation) {
      alert("Заполните все поля!");
      return;
    }

    const newNewsItem = {
      id: news.length + 1,
      title: newTitle,
      content: newContent,
      discipline: newDiscipline,
      time: newTime,
      location: newLocation,
      date: new Date().toLocaleDateString(),
    };

    setNews([newNewsItem, ...news]);
    setNewTitle('');
    setNewContent('');
    setNewDiscipline('');
    setNewTime('');
    setNewLocation('');
  };

  return (
    <div className="container">
      <h1>Новости</h1>
      <div className="mb-4">
        <h4>Добавить новость</h4>
        <input type="text" className="form-control mb-2" placeholder="Заголовок" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
        <textarea className="form-control mb-2" placeholder="Текст новости" value={newContent} onChange={(e) => setNewContent(e.target.value)} />
        <input type="text" className="form-control mb-2" placeholder="Дисциплина" value={newDiscipline} onChange={(e) => setNewDiscipline(e.target.value)} />
        <input type="text" className="form-control mb-2" placeholder="Время проведения" value={newTime} onChange={(e) => setNewTime(e.target.value)} />
        <input type="text" className="form-control mb-2" placeholder="Место проведения" value={newLocation} onChange={(e) => setNewLocation(e.target.value)} />
        <button className="btn btn-success" onClick={handleAddNews}>Добавить</button>
      </div>
      <div className="news-list" style={{ maxHeight: '500px', overflowY: 'auto' }}>
        {news.map(item => (
          <div key={item.id} className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">{item.title}</h5>
              <p className="card-text">{item.content}</p>
              <p><strong>Дисциплина:</strong> {item.discipline}</p>
              <p><strong>Время:</strong> {item.time}</p>
              <p><strong>Место:</strong> {item.location}</p>
              <p className="text-muted">Дата: {item.date}</p>
              <button className="btn btn-primary" onClick={() => alert(`Запись на ${item.title} скоро будет доступна!`)}>Записаться</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsPage;
