import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { movieService } from '../services/api';
import { AuthContext } from '../contexts/AuthContext';
import './AdminForms.css';

const AddMovie = () => {
  const [formData, setFormData] = useState({
    imdb_id: '',
    title: '',
    poster_path: '',
    youtube_id: '',
    genre: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const authContext = useContext(AuthContext);
  const { user } = authContext || { user: null };
  const navigate = useNavigate();

  const genres = ['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller'];

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="admin-container">
        <div className="error">Access denied. Admin privileges required.</div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleGenreChange = (genreName) => {
    const genreMap = {
      'Action': 1, 'Adventure': 2, 'Comedy': 3, 'Drama': 4, 'Fantasy': 5, 
      'Horror': 6, 'Mystery': 7, 'Romance': 8, 'Sci-Fi': 9, 'Thriller': 10
    };
    
    const genreObj = {
      genre_id: genreMap[genreName],
      genre_name: genreName
    };
    
    const existingGenre = formData.genre.find(g => g.genre_name === genreName);
    const updatedGenres = existingGenre
      ? formData.genre.filter(g => g.genre_name !== genreName)
      : [...formData.genre, genreObj];
    
    setFormData({
      ...formData,
      genre: updatedGenres
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const movieData = {
        imdb_id: formData.imdb_id,
        title: formData.title,
        poster_path: formData.poster_path,
        youtube_id: formData.youtube_id,
        genre: formData.genre
      };

      await movieService.createMovie(movieData);
      setSuccess('Movie added successfully!');
      
      // Clear form after success
      setTimeout(() => {
        navigate('/movies');
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add movie');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-form">
        <h2>Add New Movie</h2>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="imdb_id">IMDb ID *</label>
              <input
                type="text"
                id="imdb_id"
                name="imdb_id"
                value={formData.imdb_id}
                onChange={handleChange}
                required
                placeholder="tt1234567"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="title">Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="poster_path">Poster URL *</label>
              <input
                type="url"
                id="poster_path"
                name="poster_path"
                value={formData.poster_path}
                onChange={handleChange}
                required
                placeholder="https://image.tmdb.org/t/p/w500/..."
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="youtube_id">YouTube Trailer ID *</label>
              <input
                type="text"
                id="youtube_id"
                name="youtube_id"
                value={formData.youtube_id}
                onChange={handleChange}
                required
                placeholder="dQw4w9WgXcQ"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Genres *</label>
            <div className="genre-grid">
              {genres.map(genre => (
                <label key={genre} className="genre-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.genre.some(g => g.genre_name === genre)}
                    onChange={() => handleGenreChange(genre)}
                  />
                  {genre}
                </label>
              ))}
            </div>
          </div>
          
          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Adding Movie...' : 'Add Movie'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMovie;