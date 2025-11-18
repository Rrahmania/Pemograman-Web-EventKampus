import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../App.css';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowDropdown(false);
  };

  return (
    <header className="main-header">
      <div className="header-content">
        <Link to="/" className="logo">
          <h2>🎓 Event Kampus</h2>
        </Link>

        <nav className="nav-menu">
          <Link to="/" className="nav-link">Beranda</Link>
          <Link to="/events" className="nav-link">Event</Link>
          
          {isAuthenticated ? (
            <div className="user-menu">
              <button 
                className="user-button"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <span className="user-avatar">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
                <span className="user-name">{user?.name}</span>
                <span className="dropdown-arrow">▼</span>
              </button>

              {showDropdown && (
                <div className="dropdown-menu">
                  <div className="user-info">
                    <strong>{user.name}</strong>
                    <small>{user.email}</small>
                    <small className="role-badge">{user.role}</small>
                  </div>
                  <div className="dropdown-divider"></div>
                  <Link 
                    to="/profile" 
                    className="dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    Profil Saya
                  </Link>
                  {user.role === 'admin' && (
                    <Link 
                      to="/admin" 
                      className="dropdown-item"
                      onClick={() => setShowDropdown(false)}
                    >
                      Admin Panel
                    </Link>
                  )}
                  <button 
                    className="dropdown-item logout-button"
                    onClick={handleLogout}
                  >
                    Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="login-button">Masuk</Link>
              <Link to="/register" className="register-button">Daftar</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;