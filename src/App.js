import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'; 

import HomePage from './components/HomePage';
import RegisterPage from './components/RegisterPage';
import LoginPage from './components/LoginPage';
import ProfilePage from './components/ProfilePage';
import CompetitionsPage from './components/CompetitionsPage';
import ResultsPage from './components/ResultsPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import NewsPage from './components/NewsPage'; 
import AdminPage from './components/AdminPage';
import CompetitionRegistrationPage from './components/CompetitionRegistrationPage'; // Импортируйте компонент регистрации

const Navbar = ({ isLoggedIn, isAdmin, onLogout }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">🏆 Спортивные соревнования</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ml-auto">
            <li className="nav-item"><Link className="nav-link" to="/">Главная</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/competitions">Соревнования</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/results">Результаты</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/news">Новости</Link></li> 
            <li className="nav-item"><Link className="nav-link" to="/about">О нас</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Контакты</Link></li>
            {!isLoggedIn ? (
              <>
                <li className="nav-item"><Link className="btn btn-success mx-2" to="/register">Регистрация</Link></li>
                <li className="nav-item"><Link className="btn btn-light" to="/login">Вход</Link></li>
              </>
            ) : (
              <>
                {isAdmin ? (
                  <li className="nav-item"><Link className="btn btn-warning" to="/admin">Админка</Link></li>
                ) : (
                  <li className="nav-item"><Link className="btn btn-light" to="/profile">Профиль</Link></li>
                )}
                <li className="nav-item"><button className="btn btn-danger" onClick={onLogout}>Выйти</button></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary text-white text-center py-3">
      &copy; 2025 Все права защищены. Спортивные соревнования.
    </footer>
  );
};

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (savedUser) {
      setIsLoggedIn(true);
      setUserInfo(savedUser);
      setIsAdmin(savedUser.role === 'admin');
    }
  }, []);

  const handleLogin = (user) => {
    setIsLoggedIn(true);
    setUserInfo(user);
    setIsAdmin(user.role === 'admin');
    localStorage.setItem('user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserInfo(null);
    setIsAdmin(false);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} isAdmin={isAdmin} onLogout={handleLogout} />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/profile" element={<ProfilePage user={userInfo} />} />
          <Route path="/competitions" element={<CompetitionsPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/news" element={<NewsPage />} /> 
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/register-competition" element={<CompetitionRegistrationPage />} /> {/* Добавлен маршрут */}
          {isAdmin && <Route path="/admin" element={<AdminPage />} />}
        </Routes>
      </div>
      <Footer />
    </Router>
  );
};

export default App;
