import React, { useState } from 'react';

const ResultsPage = () => {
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

  const disciplinesWithDistance = ['Легкая атлетика', 'Плавание', 'Велоспорт', 'Триатлон'];

  const [results, setResults] = useState([
    { 
      id: 1, 
      competition: 'Футбол', 
      winner: 'Команда А', 
      score: '3-1', 
      details: 'Финал Кубка города',
      date: '2025-01-25',
      location: 'Стадион Спартак',
      referee: 'Иван Иванов',
      audience: '5000 зрителей',
      matchStats: {
        possession: '60%-40%',
        shots: '15-10',
        corners: '5-3',
      },
      participants: ['Игрок 1', 'Игрок 2', 'Игрок 3'],
    },
    { 
      id: 2, 
      competition: 'Баскетбол', 
      winner: 'Команда Б', 
      score: '85-79', 
      details: 'Чемпионат региона',
      date: '2025-01-22',
      location: 'Арена Москва',
      referee: 'Петр Петров',
      audience: '3000 зрителей',
      matchStats: {
        possession: '55%-45%',
        shots: '40-35',
        fouls: '10-15',
      },
      participants: ['Игрок 4', 'Игрок 5', 'Игрок 6'],
    },
  ]);

  const [newResult, setNewResult] = useState({ 
    competition: '', 
    winner: '', 
    score: '', 
    details: '', 
    date: '', 
    location: '', 
    referee: '', 
    audience: '', 
    matchStats: {},
    selectedDiscipline: '', 
    distance: '', 
    participants: []
  });

  const [selectedResult, setSelectedResult] = useState(null);
  const [showTable, setShowTable] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleChange = (e) => {
    setNewResult({ ...newResult, [e.target.name]: e.target.value });
  };

  const handleAddParticipant = () => {
    if (newResult.winner.trim() && !newResult.participants.includes(newResult.winner)) {
      setNewResult(prevState => ({
        ...prevState,
        participants: [...prevState.participants, newResult.winner],
        winner: '' 
      }));
    }
  };

  const handleAddResult = () => {
    if (!newResult.competition || !newResult.winner || !newResult.score || !newResult.details || !newResult.date || !newResult.location || !newResult.selectedDiscipline) {
      alert('Заполните все поля!');
      return;
    }
    setResults([...results, { id: results.length + 1, ...newResult }]);
    setNewResult({ 
      competition: '', 
      winner: '', 
      score: '', 
      details: '', 
      date: '', 
      location: '', 
      referee: '', 
      audience: '', 
      matchStats: {},
      selectedDiscipline: '',
      distance: '',
      participants: []
    });
    setShowAddForm(false);
  };

  const toggleDetails = (id) => {
    if (selectedResult && selectedResult.id === id) {
      setSelectedResult(null);
    } else {
      const result = results.find((res) => res.id === id);
      setSelectedResult(result);
    }
  };

  return (
    <div className="container">
      <h1>📊 Результаты соревнований</h1>

      <div className="d-flex justify-content-between mb-3">
        <button className="btn btn-primary" onClick={() => setShowTable(!showTable)}>
          {showTable ? 'Скрыть результаты' : 'Показать результаты'}
        </button>
        <button className="btn btn-success" onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Отмена' : 'Добавить результат'}
        </button>
      </div>

      {showTable && (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Соревнование</th>
              <th>Победитель</th>
              <th>Счет</th>
              <th>Детали</th>
            </tr>
          </thead>
          <tbody>
            {results.map((res) => (
              <tr key={res.id} onClick={() => toggleDetails(res.id)} style={{ cursor: 'pointer' }}>
                <td>{res.competition}</td>
                <td>{res.winner}</td>
                <td>{res.score}</td>
                <td>{res.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selectedResult && (
        <div className="mt-4 p-3 border">
          <h3>📌 Подробная информация</h3>
          <p><strong>Соревнование:</strong> {selectedResult.competition}</p>
          <p><strong>Победитель:</strong> {selectedResult.winner}</p>
          <p><strong>Счет:</strong> {selectedResult.score}</p>
          <p><strong>Дата:</strong> {selectedResult.date}</p>
          <p><strong>Место проведения:</strong> {selectedResult.location}</p>
          <p><strong>Судья:</strong> {selectedResult.referee}</p>
          <p><strong>Зрители:</strong> {selectedResult.audience}</p>
          <h4>Статистика матча:</h4>
          <ul>
            <li><strong>Владение мячом:</strong> {selectedResult.matchStats.possession}</li>
            <li><strong>Удары по воротам:</strong> {selectedResult.matchStats.shots}</li>
            <li><strong>Угловые:</strong> {selectedResult.matchStats.corners || selectedResult.matchStats.fouls}</li>
          </ul>

          <h4>Участники:</h4>
          <ul>
            {selectedResult.participants.map((participant, index) => (
              <li key={index}>{participant}</li>
            ))}
          </ul>

          <button className="btn btn-danger mt-2" onClick={() => setSelectedResult(null)}>Закрыть</button>
        </div>
      )}

      {showAddForm && (
        <div className="border p-3">
          <h3>Добавить новый результат</h3>
          <select 
            className="form-control mb-2" 
            name="selectedDiscipline" 
            value={newResult.selectedDiscipline} 
            onChange={handleChange}
          >
            <option value="">Выберите дисциплину</option>
            {disciplines.map((discipline, index) => (
              <option key={index} value={discipline}>{discipline}</option>
            ))}
          </select>
          <input type="text" className="form-control mb-2" placeholder="Соревнование" name="competition" value={newResult.competition} onChange={handleChange} />
          <input type="text" className="form-control mb-2" placeholder="Победитель" name="winner" value={newResult.winner} onChange={handleChange} />
          <input type="text" className="form-control mb-2" placeholder="Счет" name="score" value={newResult.score} onChange={handleChange} />
          <input type="text" className="form-control mb-2" placeholder="Доп. информация" name="details" value={newResult.details} onChange={handleChange} />

          <input 
            type="date" 
            className="form-control mb-2" 
            name="date" 
            value={newResult.date} 
            onChange={handleChange} 
          />

          <select 
            className="form-control mb-2" 
            name="location" 
            value={newResult.location} 
            onChange={handleChange}
          >
            <option value="">Выберите место проведения</option>
            {locations.map((location, index) => (
              <option key={index} value={location}>{location}</option>
            ))}
          </select>

          <input type="text" className="form-control mb-2" placeholder="Судья" name="referee" value={newResult.referee} onChange={handleChange} />
          <input type="text" className="form-control mb-2" placeholder="Зрители" name="audience" value={newResult.audience} onChange={handleChange} />

          {disciplinesWithDistance.includes(newResult.selectedDiscipline) && (
            <div className="form-group">
              <label>Выберите дистанцию:</label>
              <select className="form-control mb-2" name="distance" value={newResult.distance} onChange={handleChange}>
                <option value="">Выберите дистанцию</option>
                <option value="100">100 метров</option>
                <option value="200">200 метров</option>
                <option value="300">300 метров</option>
                <option value="500">500 метров</option>
                <option value="1000">1000 метров</option>
              </select>
            </div>
          )}

          <div className="form-group">
            <label>Добавьте участника:</label>
            <input 
              type="text" 
              className="form-control mb-2" 
              placeholder="Имя участника" 
              value={newResult.winner} 
              onChange={handleChange} 
            />
            <button className="btn btn-info mt-2" onClick={handleAddParticipant}>Добавить участника</button>
            <ul className="mt-2">
              {newResult.participants.map((participant, index) => (
                <li key={index}>{participant}</li>
              ))}
            </ul>
          </div>
          
          <div className="text-right">
            <button className="btn btn-primary" onClick={handleAddResult}>Добавить</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsPage;
