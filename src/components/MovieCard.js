import React from 'react';
import { Link } from 'react-router-dom';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  // Guard against movies without imdb_id
  if (!movie || !movie.imdb_id) {
    console.warn('MovieCard: movie missing or no imdb_id:', movie);
    return null;
  }

  const defaultPoster = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjMzMzMzMzIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMjAwIiBmaWxsPSJ3aGl0ZSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE4IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zZW0iPk5vIFBvc3RlcjwvdGV4dD4KPHN2Zz4=';
  
  const getRatingDisplay = () => {
    if (movie.admin_review && movie.admin_review.ranking) {
      return (
        <div className="admin-rating">
          <span className="rating-label">Admin Rating:</span>
          <span className="rating-value">{movie.admin_review.ranking.score}/10</span>
        </div>
      );
    }
    
    if (movie.imdb_rating) {
      return (
        <div className="imdb-rating">
          <span className="rating-label">IMDb:</span>
          <span className="rating-value">{movie.imdb_rating}/10</span>
        </div>
      );
    }
    
    return null;
  };

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.imdb_id}`} className="movie-link">
        <div className="movie-poster">
          <img
            src={movie.poster_path || defaultPoster}
            alt={movie.title}
            onError={(e) => {
              e.target.src = defaultPoster;
            }}
          />
          {getRatingDisplay()}
        </div>
        
        <div className="movie-info">
          <h3 className="movie-title">{movie.title}</h3>
          <p className="movie-year">{movie.year}</p>
          
          {movie.genres && movie.genres.length > 0 && (
            <div className="movie-genres">
              {movie.genres.slice(0, 3).map((genre, index) => (
                <span key={index} className="genre-tag">
                  {genre}
                </span>
              ))}
            </div>
          )}
          
          {movie.plot && (
            <p className="movie-plot">
              {movie.plot.length > 100
                ? `${movie.plot.substring(0, 100)}...`
                : movie.plot
              }
            </p>
          )}
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;