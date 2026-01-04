import React, { useState, useEffect } from 'react';
import { movieService } from '../services/api';
import MovieCard from './MovieCard';
import './Movies.css';

const TopRated = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTopRatedMovies();
  }, []);

  const fetchTopRatedMovies = async () => {
    try {
      setLoading(true);
      const response = await movieService.getTopRatedMovies();
      console.log('Top-rated movies response:', response);
      console.log('Response data:', response.data);
      console.log('Data type:', typeof response.data);
      console.log('Is array:', Array.isArray(response.data));
      setMovies(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      setError('Failed to fetch top-rated movies');
      console.error('Error fetching top-rated movies:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading top-rated movies...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="movie-list-container">
      <div className="container">
        <div className="movie-list-header">
          <h1>Top Rated Movies</h1>
          <p className="subtitle">Our highest-rated movies based on admin reviews and IMDb ratings</p>
        </div>

        {movies.length === 0 ? (
          <div className="no-movies">
            <p>No top-rated movies available at the moment.</p>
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

export default TopRated;