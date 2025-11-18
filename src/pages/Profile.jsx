import React from 'react';
import { useAuth } from '../hooks/useAuth';
import '../App.css';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1>Profil Saya</h1>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <div className="profile-info">
          <div className="info-item">
            <label>Nama Lengkap</label>
            <p>{user?.name}</p>
          </div>

          <div className="info-item">
            <label>Email</label>
            <p>{user?.email}</p>
          </div>

          <div className="info-item">
            <label>Peran</label>
            <p>
              <span className={`role-badge ${user?.role}`}>
                {user?.role === 'user' ? 'Mahasiswa' : 
                 user?.role === 'dosen' ? 'Dosen' : 
                 user?.role === 'admin' ? 'Administrator' : user?.role}
              </span>
            </p>
          </div>

          {user?.nim && (
            <div className="info-item">
              <label>NIM</label>
              <p>{user.nim}</p>
            </div>
          )}

          {user?.nidn && (
            <div className="info-item">
              <label>NIDN</label>
              <p>{user.nidn}</p>
            </div>
          )}
        </div>

        <div className="profile-actions">
          <button className="edit-profile-button">
            Edit Profil
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;