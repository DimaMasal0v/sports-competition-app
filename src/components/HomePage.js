import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../assets/HomePage.css';

const HomePage = () => {
  const [welcomeText, setWelcomeText] = useState('');
  const fullText = 'Добро пожаловать на сайт спортивных соревнований';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setWelcomeText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container home-page">
      <div className="row mt-4">
        <div className="col text-center">
          <h1 className="animated-text">{welcomeText}</h1>
          <nav>
            <Link to="/competitions" className="btn btn-primary m-2 animated-btn">🏆 Соревнования</Link>
            <Link to="/results" className="btn btn-secondary m-2 animated-btn">📊 Результаты</Link>
            <Link to="/news" className="btn btn-success m-2 animated-btn">📰 Новости</Link>
            <Link to="/about" className="btn btn-info m-2 animated-btn">ℹ️ О нас</Link>
            <Link to="/contact" className="btn btn-warning m-2 animated-btn">📞 Контакты</Link>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
