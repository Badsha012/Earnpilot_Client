import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import api from '../lib/api';
import { auth as firebaseAuth, googleProvider } from '../lib/firebase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    const token = localStorage.getItem('earnpilot-token');
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const { data } = await api.get('/me');
      setUser(data);
    } catch {
      localStorage.removeItem('earnpilot-token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const auth = useMemo(
    () => ({
      user,
      loading,
      refreshUser,
      login: async (payload) => {
        const { data } = await api.post('/auth/login', payload);
        localStorage.setItem('earnpilot-token', data.token);
        setUser(data.user);
      },
      register: async (payload) => {
        const { data } = await api.post('/auth/register', payload);
        localStorage.setItem('earnpilot-token', data.token);
        setUser(data.user);
      },
      googleLogin: async () => {
        const result = await signInWithPopup(firebaseAuth, googleProvider);
        const firebaseUser = result.user;
        const { data } = await api.post('/auth/google', {
          name: firebaseUser.displayName,
          email: firebaseUser.email,
          photo: firebaseUser.photoURL,
          role: 'Worker'
        });
        localStorage.setItem('earnpilot-token', data.token);
        setUser(data.user);
      },
      logout: async () => {
        await signOut(firebaseAuth).catch(() => {});
        localStorage.removeItem('earnpilot-token');
        setUser(null);
      }
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
