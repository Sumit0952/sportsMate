import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE } from '../config/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function restore() {
      try {
        const t = await AsyncStorage.getItem('token');
        if (t) {
          setToken(t);
          // fetch profile
          const res = await fetch(`${API_BASE}/profile`, { headers: { Authorization: `Bearer ${t}` } });
          if (res.ok) {
            const p = await res.json();
            if (mounted) setUser(p);
          }
        }
      } catch (err) {
        console.warn('Auth restore error', err.message || err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    restore();
    return () => { mounted = false; };
  }, []);

  const signIn = async (email, password) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password })
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Login failed');
    await AsyncStorage.setItem('token', body.token);
    setToken(body.token);
    setUser(body.user);
    return body;
  };

  const signUp = async (name, email, password) => {
    const res = await fetch(`${API_BASE}/auth/signup`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password })
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Signup failed');
    await AsyncStorage.setItem('token', body.token);
    setToken(body.token);
    setUser(body.user);
    return body;
  };

  const signOut = async () => {
    await AsyncStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const updateProfile = async (fields) => {
    if (!token) throw new Error('Not authenticated');
    const res = await fetch(`${API_BASE}/users/me`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(fields)
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Update failed');
    setUser(body);
    return body;
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, signIn, signUp, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;
