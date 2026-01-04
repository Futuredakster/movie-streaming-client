import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

export const AuthContext = createContext({
  user: null,
  login: () => {},
  register: () => {},
  logout: () => {},
  loading: false
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      console.log('AuthContext login - making request');
      const response = await authService.login({ email, password });
      console.log('AuthContext login - server response:', response);
      console.log('AuthContext login - response data:', response.data);
      console.log('AuthContext login - response data type:', typeof response.data);
      console.log('AuthContext login - response data keys:', Object.keys(response.data || {}));
      
      // Server returns data wrapped in 'response' field with snake_case field names
      const serverData = response.data.response;
      console.log('AuthContext login - serverData from response.data.response:', serverData);
      console.log('AuthContext login - serverData type:', typeof serverData);
      
      if (!serverData) {
        console.error('AuthContext login - no serverData found, trying direct access to response.data');
        console.log('AuthContext login - trying response.data directly:', response.data);
        
        // Maybe the server returns data directly without wrapping?
        if (response.data && response.data.token) {
          console.log('AuthContext login - found token directly in response.data');
          const token = response.data.token;
          const userData = {
            id: response.data.user_id,
            username: `${response.data.first_name} ${response.data.last_name}`,
            email: response.data.email,
            role: response.data.role,
            favoriteGenres: response.data.favourite_genres
          };
          
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(userData));
          setUser(userData);
          console.log('AuthContext login - user set successfully from direct access');
          return { success: true };
        }
        
        return { success: false, error: 'Invalid response structure from server' };
      }
      
      if (!serverData.token) {
        console.error('AuthContext login - missing token in server response');
        return { success: false, error: 'Invalid response from server' };
      }
      
      const token = serverData.token;
      const userData = {
        id: serverData.user_id,
        username: `${serverData.first_name} ${serverData.last_name}`,
        email: serverData.email,
        role: serverData.role,
        favoriteGenres: serverData.favourite_genres
      };
      
      console.log('AuthContext login - extracted token:', token);
      console.log('AuthContext login - extracted userData:', userData);
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      console.log('AuthContext login - user set successfully');
      
      return { success: true };
    } catch (error) {
      console.error('AuthContext login - error:', error);
      return { 
        success: false, 
        error: error.response?.data?.error || 'Login failed' 
      };
    }
  };

  const register = async (username, email, password, favoriteGenres = []) => {
    try {
      // Split username into first and last name (simple split)
      const nameParts = username.split(' ');
      const firstName = nameParts[0] || 'User';
      const lastName = nameParts.slice(1).join(' ') || 'Unknown';
      
      // Ensure we have at least one genre
      const genres = favoriteGenres.length > 0 
        ? favoriteGenres.map((genre, index) => ({ 
            genre_id: index + 1, // Simple ID assignment
            genre_name: genre 
          }))
        : [{ genre_id: 1, genre_name: 'Drama' }]; // Default genre if none selected
      
      const requestData = { 
        first_name: firstName,
        last_name: lastName,
        email, 
        password,
        role: 'USER', // Make sure this matches the validation
        favourite_genres: genres,
        user_id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      };
      
      console.log('Sending registration request:', requestData);
      console.log('authService.register function:', authService.register);
      
      const response = await authService.register(requestData);
      
      console.log('Registration response received:', response);
      console.log('Registration response data:', response.data);
      
      const { token, user: userData } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      
      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      console.error('Error response:', error.response?.data);
      return { 
        success: false, 
        error: error.response?.data?.error || 'Registration failed' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;