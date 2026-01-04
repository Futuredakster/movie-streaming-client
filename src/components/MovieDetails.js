import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { movieService } from '../services/api';
import { AuthContext } from '../contexts/AuthContext';
import './MovieDetails.css';

const MovieDetails = () => {
  const { imdb_id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const authContext = useContext(AuthContext);
  const { user } = authContext || { user: null };

  console.log('MovieDetails imdb_id from params:', imdb_id);

  useEffect(() => {
    if (imdb_id) {
      fetchMovieDetails();
    }
  }, [imdb_id]);

  const fetchMovieDetails = async () => {
    try {
      setLoading(true);
      console.log('Fetching movie details for:', imdb_id);
      const response = await movieService.getMovieById(imdb_id);
      console.log('Movie details response:', response);
      console.log('Movie details data:', response.data);
      
      // Handle case where server returns array with one movie
      const movieData = Array.isArray(response.data) ? response.data[0] : response.data;
      console.log('Movie data keys:', Object.keys(movieData || {}));
      setMovie(movieData);
    } catch (error) {
      setError('Failed to fetch movie details');
      console.error('Error fetching movie details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading movie details...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!movie) return <div className="error">Movie not found</div>;

  const defaultPoster = 'https://via.placeholder.com/400x600/333/fff?text=No+Poster';

  return (
    <div className="movie-details-container">
      <div className="container">
        <Link to="/movies" className="back-link">← Back to Movies</Link>
        
        <div className="movie-details">
          <div className="movie-poster-large">
            <img
              src={movie.poster_url || defaultPoster}
              alt={movie.title}
              onError={(e) => {
                e.target.src = defaultPoster;
              }}
            />
          </div>
          
          <div className="movie-info-detailed">
            <h1 className="movie-title-large">{movie.title}</h1>
            <p className="movie-year-large">{movie.year}</p>
            
            {user && user.role === 'ADMIN' && (
              <div className="admin-actions">
                <Link 
                  to={`/admin/review/${movie.imdb_id}`} 
                  className="admin-review-btn"
                >
                  {movie.admin_review ? 'Update Review' : 'Add Review'}
                </Link>
              </div>
            )}
            
            {movie.genres && movie.genres.length > 0 && (
              <div className="movie-genres-large">
                {movie.genres.map((genre, index) => (
                  <span key={index} className="genre-tag-large">
                    {genre}
                  </span>
                ))}
              </div>
            )}
            
            <div className="ratings-section">
              {movie.imdb_rating && (
                <div className="rating-item">
                  <span className="rating-label">IMDb Rating:</span>
                  <span className="rating-value">{movie.imdb_rating}/10</span>
                </div>
              )}
              
              {movie.admin_review && movie.admin_review.ranking && (
                <div className="rating-item admin">
                  <span className="rating-label">Admin Rating:</span>
                  <span className="rating-value">{movie.admin_review.ranking.score}/10</span>
                </div>
              )}
            </div>
            
            {movie.plot && (
              <div className="plot-section">
                <h3>Plot</h3>
                <p>{movie.plot}</p>
              </div>
            )}
            
            {movie.admin_review && movie.admin_review.review_text && (
              <div className="admin-review-section">
                <h3>Admin Review</h3>
                <p>"{movie.admin_review.review_text}"</p>
                <p className="reviewer">- Reviewed by {movie.admin_review.reviewer || 'Admin'}</p>
              </div>
            )}
            
            <div className="movie-meta">
              <div className="meta-item">
                <span className="meta-label">IMDb ID:</span>
                <span className="meta-value">{movie.imdb_id}</span>
              </div>
              
              {movie.runtime && (
                <div className="meta-item">
                  <span className="meta-label">Runtime:</span>
                  <span className="meta-value">{movie.runtime} minutes</span>
                </div>
              )}
              
              {movie.director && (
                <div className="meta-item">
                  <span className="meta-label">Director:</span>
                  <span className="meta-value">{movie.director}</span>
                </div>
              )}
              
              {movie.actors && (
                <div className="meta-item">
                  <span className="meta-label">Cast:</span>
                  <span className="meta-value">{movie.actors}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;