import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const movieService = {
  // Public endpoints
  getAllMovies: () => api.get('/movies'),
  getTopRatedMovies: () => api.get('/movies/top-rated'),
  getMoviesByGenre: (genre) => api.get(`/movies/genre/${genre}`),
  getMovieById: (imdbId) => api.get(`/movie/${imdbId}`),
  getRecommendations: (userId) => api.get(`/movies/recommended/${userId}`),
  getHealth: () => api.get('/health'),

  // Protected endpoints
  createMovie: (movieData) => api.post('/movies', movieData),
  addAdminReview: (imdbId, reviewData) => api.put(`/movies/${imdbId}/review`, reviewData),
};

export const authService = {
  register: (userData) => api.post('/register', userData),
  login: (credentials) => api.post('/login', credentials),
};

export default api;