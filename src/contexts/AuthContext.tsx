import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  username: string;
  isAdmin: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, password: string, key: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Mock Database
  const [users, setUsers] = useState<Array<{ username: string; password: string; isAdmin: boolean }>>([
    { username: 'admin', password: 'admin123', isAdmin: true }
  ]);
  
  const [keys, setKeys] = useState<Array<{ key: string; used: boolean }>>([
    { key: 'SpotifyKeyGeneretor:AGneGGtur1342', used: false },
    { key: 'SpotifyKeyGeneretor:BGneGGtur1343', used: false },
    { key: 'SpotifyKeyGeneretor:ZGneGGtur1399', used: false },
  ]);

  useEffect(() => {
    const storedUser = localStorage.getItem('spotify_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    const foundUser = users.find(u => u.username === username && u.password === password);
    if (foundUser) {
      const userData = { username: foundUser.username, isAdmin: foundUser.isAdmin };
      setUser(userData);
      localStorage.setItem('spotify_user', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const register = async (username: string, password: string, key: string): Promise<boolean> => {
    if (users.find(u => u.username === username)) {
      return false; // User exists
    }

    const keyIndex = keys.findIndex(k => k.key === key && !k.used);
    if (keyIndex === -1) {
      return false; // Invalid or used key
    }

    // Mark key as used
    const newKeys = [...keys];
    newKeys[keyIndex].used = true;
    setKeys(newKeys);

    // Add user
    const newUsers = [...users, { username, password, isAdmin: false }];
    setUsers(newUsers);

    const userData = { username, isAdmin: false };
    setUser(userData);
    localStorage.setItem('spotify_user', JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('spotify_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
