import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const authContext = useContext(AuthContext);
  const { user, logout } = authContext || { user: null, logout: () => {} };
  console.log('Header - AuthContext:', authContext);
  console.log('Header - User:', user);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <h1>🎬 MagicStream Movies</h1>
          </Link>
          
          <nav className="nav">
            <Link to="/movies">All Movies</Link>
            <Link to="/top-rated">Top Rated</Link>
            {user && (
              <>
                <Link to="/recommendations">Recommendations</Link>
                <Link to="/add-movie">Add Movie</Link>
              </>
            )}
          </nav>

          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search movies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">🔍</button>
          </form>

          <div className="auth-section">
            {user ? (
              <div className="user-menu">
                <span>Hello, {user.username}!</span>
                {user.role === 'ADMIN' && (
                  <Link to="/admin/add-movie" className="admin-link">Add Movie</Link>
                )}
                <button onClick={handleLogout} className="logout-btn">Logout</button>
              </div>
            ) : (
              <div className="auth-links">
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;