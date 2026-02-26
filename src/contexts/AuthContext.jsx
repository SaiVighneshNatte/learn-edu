import React, { createContext, useContext, useState, useCallback } from 'react';
import { demoUsers, demoNotifications } from '@/data/mock-data';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const login = useCallback(async (email, _password) => {
    const found = demoUsers.find(u => u.email === email);
    if (found) {
      setUser(found);
      setNotifications(demoNotifications.filter(n => n.userId === found.id));
      return true;
    }
    return false;
  }, []);

  const register = useCallback(async (name, email, _password) => {
    const newUser = {
      id: `u${Date.now()}`,
      email,
      name,
      role: 'student',
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    setNotifications([]);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setNotifications([]);
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AuthContext.Provider value={{ user, login, register, logout, notifications, markNotificationRead, unreadCount }}>
      {children}
    </AuthContext.Provider>
  );
};
