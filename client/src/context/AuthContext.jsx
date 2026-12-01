import { createContext, useContext, useEffect, useState } from 'react';
import {
  registerUser,
  loginUser,
  fetchMe,
} from '../services/api';

const TOKEN_KEY = 'smartresume_token';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true); // first page-load check

  // On page refresh: if we have a token, ask the backend who we are.
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setInitializing(false);
      return;
    }
    fetchMe()
      .then((res) => setUser(res.data.user))
      .catch(() => localStorage.removeItem(TOKEN_KEY))
      .finally(() => setInitializing(false));
  }, []);

  const persist = (data) => {
    localStorage.setItem(TOKEN_KEY, data.token);
    setUser(data.user);
  };

  const register = async (name, email, password) => {
    const res = await registerUser({ name, email, password });
    persist(res.data);
    return res.data.user;
  };

  const login = async (email, password) => {
    const res = await loginUser({ email, password });
    persist(res.data);
    return res.data.user;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, initializing, register, login, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
