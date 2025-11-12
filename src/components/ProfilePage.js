import React, { useState } from 'react';

const ProfilePage = ({ user, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    username: user?.username || 'Пользователь',
    email: user?.email || 'example@email.com'
  });

  const handleEdit = () => {
    setIsEditing(!isEditing);
  };

  const handleChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <h1>Профиль</h1>
      
      {/* Заглушка для иконки */}
      <div style={{ width: 80, height: 80, backgroundColor: '#ccc', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 'bold', margin: '10px auto' }}>
        👤
      </div>

      {isEditing ? (
        <div>
          <input type="text" className="form-control mb-2" name="username" value={profileData.username} onChange={handleChange} />
          <input type="email" className="form-control mb-2" name="email" value={profileData.email} onChange={handleChange} />
          <button className="btn btn-success" onClick={handleEdit}>Сохранить</button>
        </div>
      ) : (
        <div>
          <p><strong>Имя пользователя:</strong> {profileData.username}</p>
          <p><strong>Email:</strong> {profileData.email}</p>
          <button className="btn btn-primary" onClick={handleEdit}>Редактировать</button>
        </div>
      )}

      <button className="btn btn-danger mt-3" onClick={onLogout}>Выйти</button>
    </div>
  );
};

export default ProfilePage;

