import { createContext, useState, useContext, useEffect } from 'react';
import { auth as authService } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    if (token && username) {
      setUser({ username, token });
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    const response = await authService.login(username, password);
    const { token, username: user } = response.data;
    localStorage.setItem('token', token);
    localStorage.setItem('username', user);
    setUser({ username: user, token });
    return response;
  };

  const register = async (username, password) => {
    const response = await authService.register(username, password);
    const { token, username: user } = response.data;
    localStorage.setItem('token', token);
    localStorage.setItem('username', user);
    setUser({ username: user, token });
    return response;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
