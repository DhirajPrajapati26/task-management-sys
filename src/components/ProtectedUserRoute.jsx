import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedUserRoute = ({ user, loading, children }) => {
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 text-sm">Loading...</p>
      </div>
    );
  }

  if (!user || user.role !== 'user') {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedUserRoute;