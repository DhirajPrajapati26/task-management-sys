import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import api from './api/api';
import socket from './api/socket';
import ProtectedUserRoute from './components/ProtectedUserRoute';
import Login from './components/authentication/Login';
import Signup from './components/authentication/Signup';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import UserPage from './components/UserPage';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await api.get('/auth/me');
        const currentUser = res.data.user || res.data;

        if (currentUser && currentUser.role === 'user') {
          setUser(currentUser);
        } else {
          setUser(null);
        }
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (user?._id || user?.id) {
      if (!socket.connected) {
        socket.connect();
      }
    } else {
      socket.disconnect();
    }

    return () => {
      socket.disconnect();
    };
  }, [user?._id, user?.id]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login onLogin={setUser} />
            )
          }
        />
        <Route path="/signup" element={<Signup />} />

        {/* Protected User-Only Routes */}
        <Route
          path="/"
          element={
            <ProtectedUserRoute user={user} loading={loading}>
              <Home user={user} onLogout={() => setUser(null)} />
            </ProtectedUserRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard user={user} />} />
          <Route
            path="profile"
            element={<UserPage user={user} onUpdateUser={setUser} />}
          />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;