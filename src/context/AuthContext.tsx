'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type AuthContextType = {
  isLoggedIn: boolean | null;
  username: string;
  role: string;
  checkAuth: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: null,
  username: '',
  role: '',
  checkAuth: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [username, setUsername] = useState('');
  const [role, setRole] = useState('');

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/me', { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        setIsLoggedIn(true);
        setUsername(data.user?.name || 'User');
        setRole(data.user?.role || '');
      } else {
        setIsLoggedIn(false);
        setUsername('');
        setRole('');
      }
    } catch {
      setIsLoggedIn(false);
      setUsername('');
      setRole('');
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ isLoggedIn, username, role, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
