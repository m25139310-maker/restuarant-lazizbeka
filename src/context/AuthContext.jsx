import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

/**
 * AROMA ROYALE — Demo Authentication Context
 *
 * IMPORTANT ARCHITECTURE NOTE:
 * This context uses browser LocalStorage purely for frontend demonstration.
 * It is NOT production-secure authentication. For production deployment,
 * replace these handlers with HTTP-only cookie / JWT backend auth endpoints
 * (e.g., POST /api/v1/auth/login, POST /api/v1/auth/register, GET /api/v1/auth/me).
 */

const USERS_KEY = 'aroma_royale_demo_users_v1';
const SESSION_KEY = 'aroma_royale_demo_session_v1';

const DEFAULT_DEMO_USER = {
  id: 'demo-user-01',
  fullName: 'Alisher Karimov',
  email: 'guest@aromaroyale.example',
  phone: '+998 90 123 45 67',
  address: 'Demo Address Line (Placeholder)',
  passwordDemo: 'demo1234',
  memberSince: '2026-01-15',
  tier: 'Royale Gold Member'
};

const loadUsers = () => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  localStorage.setItem(USERS_KEY, JSON.stringify([DEFAULT_DEMO_USER]));
  return [DEFAULT_DEMO_USER];
};

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, [user]);

  const login = useCallback((email, password) => {
    const users = loadUsers();
    const normalizedEmail = (email || '').trim().toLowerCase();
    const found = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.passwordDemo === password
    );
    if (!found) {
      return {
        ok: false,
        message: 'Invalid email or password. Use guest@aromaroyale.example / demo1234 or create a new demo account.'
      };
    }
    const { passwordDemo, ...safeUser } = found;
    setUser(safeUser);
    return { ok: true, user: safeUser };
  }, []);

  const loginAsDemoGuest = useCallback(() => {
    const { passwordDemo, ...safeUser } = DEFAULT_DEMO_USER;
    setUser(safeUser);
    return { ok: true, user: safeUser };
  }, []);

  const register = useCallback(({ fullName, email, phone, password }) => {
    const users = loadUsers();
    const normalizedEmail = (email || '').trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, message: 'An account with this email already exists in the demo system.' };
    }
    const newUserRecord = {
      id: `user-${Date.now().toString(36)}`,
      fullName: fullName.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      address: '',
      passwordDemo: password,
      memberSince: new Date().toISOString().split('T')[0],
      tier: 'Royale Member'
    };
    const updatedUsers = [...users, newUserRecord];
    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
    const { passwordDemo, ...safeUser } = newUserRecord;
    setUser(safeUser);
    return { ok: true, user: safeUser };
  }, []);

  const updateProfile = useCallback(
    (updates) => {
      if (!user) return { ok: false, message: 'Not signed in.' };
      const users = loadUsers();
      const updatedUsers = users.map((u) =>
        u.id === user.id ? { ...u, ...updates } : u
      );
      localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
      const updatedSession = { ...user, ...updates };
      setUser(updatedSession);
      return { ok: true, user: updatedSession };
    },
    [user]
  );

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        loginAsDemoGuest,
        register,
        updateProfile,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
