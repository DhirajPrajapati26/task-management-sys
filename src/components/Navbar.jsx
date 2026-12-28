import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const displayName = user?.name || user?.email || 'User';

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      onLogout();
      navigate('/login');
    }
  };

  return (
    <nav className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between sticky top-0 z-20">
      <Link to="/dashboard" className="text-xl font-bold text-blue-600">
        TaskFlow
      </Link>

      <div className="flex items-center gap-6">
        <Link
          to="/dashboard"
          className="text-sm font-medium text-gray-700 hover:text-blue-600 transition"
        >
          Dashboard
        </Link>
        <Link
          to="/profile"
          className="text-sm font-medium text-gray-700 hover:text-blue-600 transition"
        >
          {displayName}
        </Link>
        <button
          onClick={handleLogout}
          className="px-4 py-1.5 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;