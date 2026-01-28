import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { SpotifyLogo } from '../components/SpotifyLogo';
import { Notification } from '../components/Notification';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [quantity, setQuantity] = useState<number>(1);
  const [codes, setCodes] = useState<string>('');
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const generateCodes = () => {
    const caracteres = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const tamanho = 15;
    let codigos: string[] = [];

    for (let i = 0; i < quantity; i++) {
      let codigo = '';
      for (let j = 0; j < tamanho; j++) {
        const indice = Math.floor(Math.random() * caracteres.length);
        codigo += caracteres.charAt(indice);
      }
      codigos.push(`https://www.spotify.com/br-pt/premium/?utm_source=br-pt_brand_contextual_text&utm_medium=${codigo}`);
    }

    setCodes(codigos.join('\n'));
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(codes);
      setNotification({ message: 'Copied to clipboard!', type: 'success' });
    } catch (err) {
      setNotification({ message: 'Failed to copy', type: 'error' });
    }
  };

  const downloadTxtFile = () => {
    const element = document.createElement('a');
    const file = new Blob([codes], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'Spotify_Links.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-[#121212] p-4 md:p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:25px_25px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.1)_0%,transparent_50%)] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-[#1db954] p-2 rounded-lg">
              <SpotifyLogo className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Spotify Link Generator</h1>
          </div>
          <div className="flex items-center gap-4">
            {user?.isAdmin && (
              <button
                onClick={() => window.location.hash = '#/admin'}
                className="text-[#1db954] hover:text-white transition-colors text-sm font-medium"
              >
                Admin Panel
              </button>
            )}
            <span className="text-gray-400 text-sm">Welcome, {user?.username}</span>
            <button
              onClick={logout}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-all text-sm"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-[#1e1e1e] rounded-xl border border-white/10 p-6 shadow-xl">
          <div className="mb-6">
            <label className="block text-gray-400 text-sm mb-2">Number of Links</label>
            <div className="flex gap-4">
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="bg-[#2b2b2b] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#1db954] w-32"
                min="1"
                max="1000"
              />
              <button
                onClick={generateCodes}
                className="bg-[#1db954] hover:bg-[#1ed760] text-white font-bold px-6 py-3 rounded-lg transition-all shadow-lg shadow-[#1db954]/20"
              >
                Generate
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-400 text-sm mb-2">Generated Links</label>
            <textarea
              value={codes}
              readOnly
              className="w-full h-64 bg-[#2b2b2b] border border-white/10 rounded-lg p-4 text-white font-mono text-sm focus:outline-none focus:border-[#1db954] resize-none"
              placeholder="Links will appear here..."
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={copyToClipboard}
              disabled={!codes}
              className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-medium py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Copy All
            </button>
            <button
              onClick={downloadTxtFile}
              disabled={!codes}
              className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-medium py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Download .txt
            </button>
          </div>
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
