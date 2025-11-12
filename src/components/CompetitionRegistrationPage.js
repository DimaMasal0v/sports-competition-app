import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const disciplines = [
  'Легкая атлетика', 'Плавание', 'Футбол', 'Баскетбол', 'Волейбол', 'Теннис', 'Бокс', 'Гандбол', 'Хоккей', 
  'Фигурное катание', 'Скейтбординг', 'Сноуборд', 'Биатлон', 'Триатлон', 'Велоспорт', 'Паралимпийские виды спорта', 
  'Каратэ', 'Дзюдо', 'Самбо', 'Бадминтон', 'Регби', 'Американский футбол', 'Тхэквондо', 'Поло', 'Сумо', 'Карате', 
  'Конный спорт', 'Гольф', 'Бильярд', 'ММА (Смешанные боевые искусства)', 'Сквош', 'Парусный спорт', 'Лыжные гонки', 
  'Прыжки с трамплина', 'Гимнастика', 'Водное поло', 'Лыжный фристайл', 'Фехтование', 'Регби-7', 'Спортивная аэробика', 
  'Скалодром', 'Шахматы', 'Керлинг', 'Армрестлинг', 'Стрельба'
];

const locations = [
  'Стадион Спартак', 'Арена Москва', 'Стадион Лужники', 'Дворец спорта Олимпийский', 'Крытый теннисный центр',
  'Ледовый дворец', 'Футбольный стадион Казань', 'Теннисный клуб Крылья Советов', 'Арена ВТБ', 'Шахматный клуб',
  'Скейт-парк', 'Стадион РЖД', 'Гимнастический зал Спартак', 'Баскетбольный стадион Москва', 'Зал борьбы',
  'Гандбольный клуб Спартак', 'Водное поло Арена', 'Лыжная база Горки', 'Трамплинный комплекс Сочи',
  'Конный клуб Московский', 'Гольф-клуб Партизан', 'Парк для BMX', 'Паралимпийский стадион', 'Сквош-клуб',
  'Регби стадион Слава', 'Фехтование арена', 'Хоккейный комплекс Москва', 'Скейтбординг центр Вдохновение',
  'Триатлон зона Сочи', 'Плавательный бассейн Протон', 'Стадион на Крытом Теннисе', 'Биатлон трасса Сибири'
];

const CompetitionRegistrationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Проверка на наличие данных
  const competition = location.state || null;

  const [participant, setParticipant] = useState({
    name: '',
    email: '',
    phone: '',
    birthDate: '',
    competitionId: competition ? competition.id : '',
    competitionLocation: competition ? competition.location : '',
    discipline: competition ? competition.discipline : '',  // Добавили дисциплину
    selectedDiscipline: '',
    selectedLocation: ''
  });

  useEffect(() => {
    if (!competition) {
      navigate('/competitions');  // Перенаправление на страницу соревнований, если данных нет
    }
  }, [competition, navigate]);

  const handleChange = (e) => {
    setParticipant({ ...participant, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!participant.name || !participant.email || !participant.phone || !participant.birthDate) {
      alert('⚠️ Заполните все поля!');
      return;
    }

    // Добавление выбранной дисциплины и места в JSON
    const registrationData = {
      ...participant,
      selectedDiscipline: participant.selectedDiscipline,
      selectedLocation: participant.selectedLocation
    };

    // Пример вывода в консоль
    const jsonData = JSON.stringify(registrationData);
    console.log("Данные для записи в JSON:", jsonData);

    alert(`✅ Вы успешно записаны в дисциплине "${participant.selectedDiscipline}"!`);
  };

  return (
    <div className="container">
      <h1>📌 Запись на соревнование</h1>
      {competition ? (
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">ФИО:</label>
            <input 
              type="text" 
              className="form-control" 
              name="name" 
              value={participant.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Дата рождения:</label>
            <input 
              type="date" 
              className="form-control" 
              name="birthDate" 
              value={participant.birthDate}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email:</label>
            <input 
              type="email" 
              className="form-control" 
              name="email" 
              value={participant.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Телефон:</label>
            <input 
              type="text" 
              className="form-control" 
              name="phone" 
              value={participant.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Место проведения:</label>
            <select 
              name="selectedLocation" 
              className="form-control" 
              value={participant.selectedLocation} 
              onChange={handleChange}
              required
            >
              <option value="">Выберите место проведения</option>
              {locations.map((location, index) => (
                <option key={index} value={location}>{location}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Дисциплина:</label>
            <select 
              name="selectedDiscipline" 
              className="form-control" 
              value={participant.selectedDiscipline} 
              onChange={handleChange}
              required
            >
              <option value="">Выберите дисциплину</option>
              {disciplines.map((discipline, index) => (
                <option key={index} value={discipline}>{discipline}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn btn-success">📌 Записаться</button>
        </form>
      ) : (
        <p className="text-danger">⚠️ Ошибка: соревнование не выбрано!</p>
      )}
    </div>
  );
};

export default CompetitionRegistrationPage;
