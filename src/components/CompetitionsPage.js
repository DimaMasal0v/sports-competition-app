import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import competitionsData from '../data/competitions.json';

const CompetitionsPage = () => {
  const [competitions, setCompetitions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setCompetitions(competitionsData);
  }, []);

  return (
    <div className="container">
      <h1 className="mb-4">🏆 Предстоящие соревнования</h1>

      {competitions.length === 0 ? (
        <p>⚠️ Нет доступных соревнований.</p>
      ) : (
        <div className="list-group">
          {competitions.map((comp) => (
            <div key={comp.id} className="list-group-item">
              <h4>{comp.name}</h4>
              <p>{comp.description}</p>
              <p><strong>Дисциплина:</strong> {comp.discipline}</p>
              <p><strong>Время:</strong> {comp.time}</p>
              <p><strong>Место:</strong> {comp.location}</p>
              <button
                className="btn btn-primary mt-2"
                onClick={() => navigate(`/register-competition`, { state: comp })}
              >
                📌 Записаться
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompetitionsPage;
