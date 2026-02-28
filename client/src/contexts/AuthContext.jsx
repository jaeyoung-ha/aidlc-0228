import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { adminLogin as apiAdminLogin } from '../api/auth.api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('adminToken'));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('adminUser');
    return saved ? JSON.parse(saved) : null;
  });
  const [store, setStore] = useState(() => {
    const saved = localStorage.getItem('adminStore');
    return saved ? JSON.parse(saved) : null;
  });

  const isAuthenticated = !!token && !!user;

  const login = useCallback(async (storeId, username, password) => {
    const result = await apiAdminLogin(storeId, username, password);
    setToken(result.token);
    setUser(result.admin);
    setStore(result.store);
    localStorage.setItem('adminToken', result.token);
    localStorage.setItem('adminUser', JSON.stringify(result.admin));
    localStorage.setItem('adminStore', JSON.stringify(result.store));
    return result;
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    setStore(null);
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    localStorage.removeItem('adminStore');
  }, []);

  const isManager = useCallback(() => user?.role === 'manager', [user]);

  useEffect(() => {
    // 16시간 세션 체크 (간단 구현)
    const loginTime = localStorage.getItem('adminLoginTime');
    if (loginTime && Date.now() - Number(loginTime) > 16 * 60 * 60 * 1000) {
      logout();
    }
  }, [logout]);

  return (
    <AuthContext.Provider value={{ token, user, store, isAuthenticated, login, logout, isManager }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
