import React, { useState, useEffect } from 'react';
import { movieService } from '../services/api';
import MovieCard from './MovieCard';
import './Movies.css';

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterGenre, setFilterGenre] = useState('');

  const genres = ['All', 'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller'];

  useEffect(() => {
    fetchMovies();
  }, [filterGenre]);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      let response;
      
      if (filterGenre && filterGenre !== 'All') {
        response = await movieService.getMoviesByGenre(filterGenre);
      } else {
        response = await movieService.getAllMovies();
      }
      
      console.log('Movies response:', response);
      console.log('Response data:', response.data);
      console.log('Is array:', Array.isArray(response.data));
      setMovies(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      setError('Failed to fetch movies');
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading movies...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="movie-list-container">
      <div className="container">
        <div className="movie-list-header">
          <h1>All Movies</h1>
          
          <div className="filter-section">
            <label htmlFor="genre-filter">Filter by Genre:</label>
            <select
              id="genre-filter"
              value={filterGenre}
              onChange={(e) => setFilterGenre(e.target.value)}
              className="genre-filter"
            >
              {genres.map(genre => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </div>
        </div>

        {movies.length === 0 ? (
          <div className="no-movies">
            <p>No movies found{filterGenre && filterGenre !== 'All' ? ` for genre "${filterGenre}"` : ''}.</p>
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

export default MovieList;