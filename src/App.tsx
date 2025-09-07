import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import About from './pages/About';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import DetectImage from './pages/DetectImage';
import DetectVideo from './pages/DetectVideo';
import DetectLive from './pages/DetectLive';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />

            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route 
              path="dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route path="detect-image" element={<DetectImage />} />
            <Route path="detect-video" element={<DetectVideo />} />
            <Route path="detect-live" element={<DetectLive />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;