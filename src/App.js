import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { AuthProvider, AuthContext } from './contexts/AuthContext';

// Components
import Header from './components/Header';
import Login from './components/Login';
import Register from './components/Register';
import MovieList from './components/MovieList';
import TopRated from './components/TopRated';
import Recommendations from './components/Recommendations';
import MovieDetails from './components/MovieDetails';
import AddMovie from './components/AddMovie';
import AdminReview from './components/AdminReview';

// Separate component to access AuthContext
function AppContent() {
  const authContext = useContext(AuthContext);
  const { user } = authContext || { user: null };

  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<MovieList />} />
            <Route path="/movies" element={<MovieList />} />
            <Route path="/top-rated" element={<TopRated />} />
            <Route path="/movie/:imdb_id" element={<MovieDetails />} />
            
            {/* Auth Routes */}
            <Route 
              path="/login" 
              element={user ? <Navigate to="/" /> : <Login />} 
            />
            <Route 
              path="/register" 
              element={user ? <Navigate to="/" /> : <Register />} 
            />
            
            {/* Protected Routes */}
            <Route 
              path="/recommendations" 
              element={user ? <Recommendations /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/recommendations/:userId" 
              element={user ? <Recommendations /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/add-movie" 
              element={user ? <AddMovie /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/admin/review/:imdb_id" 
              element={user ? <AdminReview /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
