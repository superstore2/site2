import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { SpotifyLogo } from '../components/SpotifyLogo';
import { Notification } from '../components/Notification';

interface RegisterProps {
  onSwitchToLogin: () => void;
}

export const Register: React.FC<RegisterProps> = ({ onSwitchToLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [key, setKey] = useState('');
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await register(username, password, key);
    if (success) {
      setNotification({ message: 'Registration successful!', type: 'success' });
    } else {
      setNotification({ message: 'Registration failed. Invalid key or user exists.', type: 'error' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#121212] p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:25px_25px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.15)_0%,transparent_60%)] pointer-events-none"></div>

      <div className="bg-[#1e1e1e] p-8 rounded-xl shadow-2xl w-full max-w-md border border-white/10 relative z-10 backdrop-blur-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-[#1db954] p-3 rounded-full mb-4 shadow-[0_0_20px_rgba(29,185,84,0.3)]">
            <SpotifyLogo className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Create Account</h1>
          <p className="text-gray-400 text-sm mt-2">Enter your access key to register</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#2b2b2b] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#1db954] focus:ring-1 focus:ring-[#1db954] transition-all"
              placeholder="Choose a username"
              required
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#2b2b2b] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#1db954] focus:ring-1 focus:ring-[#1db954] transition-all"
              placeholder="Create a password"
              required
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-1">Access Key</label>
            <input
              type="text"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="w-full bg-[#2b2b2b] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#1db954] focus:ring-1 focus:ring-[#1db954] transition-all font-mono"
              placeholder="SpotifyKeyGeneretor:..."
              required
            />
            <p className="text-xs text-gray-500 mt-1">Format: SpotifyKeyGeneretor:[Letter]GneGGtur[Number]</p>
          </div>
          <button
            type="submit"
            className="w-full bg-[#1db954] hover:bg-[#1ed760] text-white font-bold py-3 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#1db954]/20"
          >
            Register
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm">
            Already have an account?{' '}
            <button onClick={onSwitchToLogin} className="text-[#1db954] hover:underline font-medium">
              Login
            </button>
          </p>
        </div>
      </div>

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
};
