import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { clearSession, loginAccount, readSession, registerAccount, saveSession } from '../services/auth';

const AuthContext = createContext(null);

// restoreDelay: имитация проверки токена на «сервере». В тестах ставим 0
export function AuthProvider({ children, restoreDelay = 300 }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // идёт проверка сохранённой сессии

  useEffect(() => {
    const timer = setTimeout(() => {
      setUser(readSession());
      setIsLoading(false);
    }, restoreDelay);
    return () => clearTimeout(timer);
  }, [restoreDelay]);

  const login = useCallback(async (credentials, remember = false) => {
    const found = await loginAccount(credentials);
    saveSession(found, remember);
    setUser(found);
    return found;
  }, []);

  // После регистрации сразу входим в аккаунт
  const register = useCallback(async (data) => {
    const created = await registerAccount(data);
    saveSession(created, true);
    setUser(created);
    return created;
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, isAuthenticated: Boolean(user), login, register, logout }),
    [user, isLoading, login, register, logout]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
AuthProvider.propTypes = { children: PropTypes.node, restoreDelay: PropTypes.number };

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth нужно вызывать внутри AuthProvider');
  return ctx;
}
