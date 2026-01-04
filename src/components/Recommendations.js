import React, { useState, useEffect, useContext } from 'react';
import { movieService } from '../services/api';
import { AuthContext } from '../contexts/AuthContext';
import MovieCard from './MovieCard';
import './Movies.css';

const Recommendations = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const authContext = useContext(AuthContext);
  const { user } = authContext || { user: null };

  useEffect(() => {
    console.log('User in recommendations:', user);
    if (user && user.user_id) {
      fetchRecommendations();
    } else {
      console.log('No user or user_id found');
    }
  }, [user]);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      console.log('Fetching recommendations for user:', user.user_id);
      const response = await movieService.getRecommendations(user.user_id);
      console.log('Recommendations response:', response);
      setMovies(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      setError('Failed to fetch recommendations');
      console.error('Error fetching recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="movie-list-container">
        <div className="container">
          <div className="no-movies">
            <p>Please log in to see personalized recommendations.</p>
          </div>
        </div>
      </div>
    );
  }

  if (loading) return <div className="loading">Loading your recommendations...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="movie-list-container">
      <div className="container">
        <div className="movie-list-header">
          <h1>Recommended for You</h1>
          <p className="subtitle">Based on your favorite genres: {user.favoriteGenres?.join(', ') || 'None specified'}</p>
        </div>

        {movies.length === 0 ? (
          <div className="no-movies">
            <p>
              No recommendations available yet. 
              {user.favoriteGenres?.length === 0 && 
                " Try updating your favorite genres in your profile to get better recommendations!"
              }
            </p>
          </div>
        ) : (
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.imdb_id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommendations;