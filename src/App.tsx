import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { AdminPanel } from './pages/AdminPanel';
import { MouseTrail } from './components/MouseTrail';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState<'login' | 'register' | 'dashboard' | 'admin'>('login');

  // Simple hash routing simulation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/admin' && user?.isAdmin) {
        setCurrentPage('admin');
      } else if (hash === '#/') {
        setCurrentPage('dashboard');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Check initial hash
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [user]);

  // If user is logged in, default to dashboard unless hash says otherwise
  useEffect(() => {
    if (user && currentPage === 'login') {
      setCurrentPage('dashboard');
    }
  }, [user, currentPage]);

  if (!user) {
    if (currentPage === 'register') {
      return <Register onSwitchToLogin={() => setCurrentPage('login')} />;
    }
    return <Login onSwitchToRegister={() => setCurrentPage('register')} />;
  }

  // User is logged in
  if (currentPage === 'admin' && user.isAdmin) {
    return <AdminPanel />;
  }

  return <Dashboard />;
};

export function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-[#121212]">
        <MouseTrail />
        <AppContent />
      </div>
    </AuthProvider>
  );
}
