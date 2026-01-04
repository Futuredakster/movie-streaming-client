import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to MagicStream Movies</h1>
          <p className="hero-subtitle">
            Discover amazing movies with personalized recommendations
          </p>
          <div className="hero-buttons">
            <Link to="/movies" className="btn btn-primary">Browse Movies</Link>
            <Link to="/top-rated" className="btn btn-secondary">Top Rated</Link>
          </div>
        </div>
      </div>

      <div className="features-section">
        <div className="container">
          <h2>Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎬</div>
              <h3>Extensive Library</h3>
              <p>Browse through our carefully curated collection of movies across all genres.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Expert Reviews</h3>
              <p>Read detailed admin reviews and ratings to help you choose your next watch.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Personalized Recommendations</h3>
              <p>Get movie suggestions tailored to your favorite genres and preferences.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Top Rated Collection</h3>
              <p>Discover the highest-rated movies based on IMDb and admin reviews.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="cta-section">
        <div className="container">
          <h2>Ready to Start Watching?</h2>
          <p>Join MagicStream today and get personalized movie recommendations!</p>
          <Link to="/register" className="btn btn-primary btn-large">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;