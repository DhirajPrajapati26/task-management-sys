import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Home = ({ user, onLogout }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar user={user} onLogout={onLogout} />
      <main className="flex-1 max-w-6xl w-full mx-auto p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default Home;