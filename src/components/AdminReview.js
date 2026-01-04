import React, { useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movieService } from '../services/api';
import { AuthContext } from '../contexts/AuthContext';
import './AdminForms.css';

const AdminReview = () => {
  const { imdb_id } = useParams();
  const [formData, setFormData] = useState({
    review_text: '',
    score: '',
    reviewer: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const authContext = useContext(AuthContext);
  const { user } = authContext || { user: null };
  const navigate = useNavigate();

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const reviewData = {
        admin_review: formData.review_text,
        rating: parseInt(formData.score)
      };

      await movieService.addAdminReview(imdb_id, reviewData);
      setSuccess('Admin review added successfully!');
      
      // Redirect after success
      setTimeout(() => {
        navigate(`/movie/${imdb_id}`);
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-form">
        <h2>Add Admin Review</h2>
        <p className="subtitle">Movie ID: {imdb_id}</p>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="reviewer">Reviewer Name</label>
            <input
              type="text"
              id="reviewer"
              name="reviewer"
              value={formData.reviewer}
              onChange={handleChange}
              placeholder={`Default: ${user.username}`}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="score">Rating (1-10) *</label>
            <input
              type="number"
              id="score"
              name="score"
              value={formData.score}
              onChange={handleChange}
              required
              min="1"
              max="10"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="review_text">Review *</label>
            <textarea
              id="review_text"
              name="review_text"
              value={formData.review_text}
              onChange={handleChange}
              required
              rows="6"
              placeholder="Write your detailed review here..."
            />
          </div>
          
          <div className="form-actions">
            <button 
              type="button" 
              onClick={() => navigate(`/movie/${imdb_id}`)}
              className="cancel-btn"
            >
              Cancel
            </button>
            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? 'Adding Review...' : 'Add Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminReview;