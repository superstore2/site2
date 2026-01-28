import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Notification } from '../components/Notification';

export const AdminPanel: React.FC = () => {
  const { logout } = useAuth();
  const [keyCount, setKeyCount] = useState<number>(1);
  const [generatedKeys, setGeneratedKeys] = useState<string[]>([]);
  const [allKeys, setAllKeys] = useState<string[]>([
    'SpotifyKeyGeneretor:AGneGGtur1342',
    'SpotifyKeyGeneretor:BGneGGtur1343',
    'SpotifyKeyGeneretor:ZGneGGtur1399',
  ]);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const generateAdminKeys = () => {
    const newKeys: string[] = [];
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    
    for (let i = 0; i < keyCount; i++) {
      const randomLetter = chars[Math.floor(Math.random() * chars.length)];
      const randomNum = Math.floor(Math.random() * 9000) + 1000; // 4 digits
      const key = `SpotifyKeyGeneretor:${randomLetter}GneGGtur${randomNum}`;
      newKeys.push(key);
    }
    
    setGeneratedKeys(newKeys);
    setAllKeys([...allKeys, ...newKeys]);
    setNotification({ message: `${keyCount} keys generated!`, type: 'success' });
  };

  const downloadKeys = () => {
    const element = document.createElement('a');
    const file = new Blob([generatedKeys.join('\n')], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'generated_keys.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    setNotification({ message: 'Keys downloaded!', type: 'success' });
  };

  const clearGenerated = () => {
    setGeneratedKeys([]);
    setNotification({ message: 'Cleared!', type: 'success' });
  };

  const copyKeys = async () => {
    try {
      await navigator.clipboard.writeText(generatedKeys.join('\n'));
      setNotification({ message: 'Keys copied!', type: 'success' });
    } catch (err) {
      setNotification({ message: 'Failed to copy', type: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] p-4 md:p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:25px_25px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,0,0,0.1)_0%,transparent_50%)] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
            <p className="text-gray-400 text-sm">Key Management System</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => window.location.hash = '#/'}
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Back to Generator
            </button>
            <button
              onClick={logout}
              className="bg-red-500/20 hover:bg-red-500/30 text-red-400 px-4 py-2 rounded-lg transition-all text-sm border border-red-500/30"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Generator Card */}
          <div className="bg-[#1e1e1e] rounded-xl border border-white/10 p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-white mb-4">Generate New Keys</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Number of Keys</label>
                <input
                  type="number"
                  value={keyCount}
                  onChange={(e) => setKeyCount(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full bg-[#2b2b2b] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500"
                  min="1"
                  max="50"
                />
              </div>
              <button
                onClick={generateAdminKeys}
                className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-red-900/20"
              >
                Generate Keys
              </button>
            </div>
          </div>

          {/* Output Card */}
          <div className="bg-[#1e1e1e] rounded-xl border border-white/10 p-6 shadow-xl flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Generated Keys</h2>
              <div className="flex gap-2">
                {generatedKeys.length > 0 && (
                  <>
                    <button
                      onClick={copyKeys}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      Copy All
                    </button>
                    <button
                      onClick={downloadKeys}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      Download
                    </button>
                    <button
                      onClick={clearGenerated}
                      className="text-sm text-red-400 hover:text-red-300 transition-colors"
                    >
                      Clear
                    </button>
                  </>
                )}
              </div>
            </div>
            <textarea
              value={generatedKeys.join('\n')}
              readOnly
              className="flex-1 w-full bg-[#2b2b2b] border border-white/10 rounded-lg p-4 text-white font-mono text-xs focus:outline-none resize-none"
              placeholder="Generated keys will appear here..."
            />
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="bg-[#1e1e1e] rounded-xl border border-white/10 p-4 text-center">
            <div className="text-2xl font-bold text-white">{allKeys.length}</div>
            <div className="text-gray-400 text-xs uppercase tracking-wider mt-1">Total Keys</div>
          </div>
          <div className="bg-[#1e1e1e] rounded-xl border border-white/10 p-4 text-center">
            <div className="text-2xl font-bold text-green-500">{allKeys.length - Math.floor(allKeys.length * 0.3)}</div>
            <div className="text-gray-400 text-xs uppercase tracking-wider mt-1">Available</div>
          </div>
          <div className="bg-[#1e1e1e] rounded-xl border border-white/10 p-4 text-center">
            <div className="text-2xl font-bold text-red-500">{Math.floor(allKeys.length * 0.3)}</div>
            <div className="text-gray-400 text-xs uppercase tracking-wider mt-1">Used</div>
          </div>
        </div>

        {/* All Keys Section */}
        <div className="mt-6 bg-[#1e1e1e] rounded-xl border border-white/10 p-6 shadow-xl">
          <h2 className="text-lg font-semibold text-white mb-4">All Generated Keys</h2>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search keys..."
              className="w-full bg-[#2b2b2b] border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-red-500"
            />
          </div>
          <div className="max-h-64 overflow-y-auto">
            {allKeys.map((key, index) => (
              <div key={index} className="py-2 px-3 hover:bg-white/5 rounded transition-colors flex justify-between items-center">
                <span className="text-gray-300 font-mono text-sm">{key}</span>
                <span className="text-xs px-2 py-1 rounded bg-green-500/20 text-green-400">Available</span>
              </div>
            ))}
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
