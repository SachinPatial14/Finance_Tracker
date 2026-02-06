import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('currentUser')));

  const handleAuthChange = () => {
    setUser(JSON.parse(localStorage.getItem('currentUser')));
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* FIX: If user is logged in, redirect them away from the Landing Page to the Dashboard */}
        <Route 
          path="/" 
          element={user ? <Navigate to="/dashboard" /> : <LandingPage />} 
        />
        
        {/* Protected Dashboard Route */}
        <Route 
          path="/dashboard" 
          element={user ? <Dashboard onLogout={handleAuthChange} /> : <Navigate to="/" />} 
        />

        {/* Auth Routes */}
        <Route 
          path="/login" 
          element={user ? <Navigate to="/dashboard" /> : <Login onLoginSuccess={handleAuthChange} />} 
        />
        <Route 
          path="/signup" 
          element={user ? <Navigate to="/dashboard" /> : <Signup />} 
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;