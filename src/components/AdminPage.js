import React, { useState } from 'react';
import competitionsData from '../data/competitions.json';

const AdminPage = () => {
  const [competitions, setCompetitions] = useState(competitionsData);

  const handleEdit = (id, field, value) => {
    setCompetitions(competitions.map(comp => 
      comp.id === id ? { ...comp, [field]: value } : comp
    ));
  };

  return (
    <div className="container">
      <h1>Админка</h1>
      <p>Редактирование соревнований:</p>
      {competitions.map((comp) => (
        <div key={comp.id} className="mb-3">
          <input type="text" className="form-control mb-2" value={comp.name} onChange={(e) => handleEdit(comp.id, 'name', e.target.value)} />
          <input type="text" className="form-control mb-2" value={comp.discipline} onChange={(e) => handleEdit(comp.id, 'discipline', e.target.value)} />
          <input type="text" className="form-control mb-2" value={comp.time} onChange={(e) => handleEdit(comp.id, 'time', e.target.value)} />
          <input type="text" className="form-control mb-2" value={comp.location} onChange={(e) => handleEdit(comp.id, 'location', e.target.value)} />
        </div>
      ))}
    </div>
  );
};

export default AdminPage;
