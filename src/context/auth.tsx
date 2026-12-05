<<<<<<< HEAD
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface User {
  id: string;
  email: string;
  phone: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, phone: string, name: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('butcher_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('butcher_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Simulate login - in real app, would call backend
    const users = JSON.parse(localStorage.getItem('butcher_users') || '{}');
    
    if (!users[email]) {
      throw new Error('User not found');
    }

    // Simple password check (SHA-256 in real app)
    const hashedPassword = btoa(password);
    if (users[email].password !== hashedPassword) {
      throw new Error('Invalid password');
    }

    const loggedInUser = {
      id: users[email].id,
      email: users[email].email,
      phone: users[email].phone,
      name: users[email].name,
    };

    setUser(loggedInUser);
    localStorage.setItem('butcher_user', JSON.stringify(loggedInUser));
  };

  const signup = async (email: string, password: string, phone: string, name: string) => {
    const users = JSON.parse(localStorage.getItem('butcher_users') || '{}');
    
    if (users[email]) {
      throw new Error('Email already registered');
    }

    const userId = `user_${Date.now()}`;
    const hashedPassword = btoa(password);
    
    users[email] = {
      id: userId,
      email,
      password: hashedPassword,
      phone,
      name,
    };

    localStorage.setItem('butcher_users', JSON.stringify(users));

    const newUser = { id: userId, email, phone, name };
    setUser(newUser);
    localStorage.setItem('butcher_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('butcher_user');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
=======
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { load, newId, remove, save, sha256 } from "@/lib/storage";

// PROTOTYPE ONLY: accounts are kept in this browser's localStorage. A real
// build would swap these functions for calls to an auth service.

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

interface StoredUser extends User {
  passwordHash: string;
}

interface AuthContextValue {
  user: User | null;
  signUp: (data: { name: string; email: string; phone: string; password: string }) => Promise<void>;
  logIn: (email: string, password: string) => Promise<void>;
  logOut: () => void;
  updateProfile: (data: Pick<User, "name" | "phone">) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const normEmail = (e: string) => e.trim().toLowerCase();
const strip = ({ passwordHash: _hash, ...user }: StoredUser): User => user;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<StoredUser[]>(() => load<StoredUser[]>("users", []));
  const [sessionId, setSessionId] = useState<string | null>(() => load<string | null>("session", null));

  useEffect(() => save("users", users), [users]);
  useEffect(() => (sessionId ? save("session", sessionId) : remove("session")), [sessionId]);

  const signUp = useCallback<AuthContextValue["signUp"]>(
    async ({ name, email, phone, password }) => {
      const e = normEmail(email);
      if (users.some((u) => u.email === e)) throw new Error("An account with this email already exists. Log in instead.");
      const user: StoredUser = {
        id: newId("U"),
        name: name.trim(),
        email: e,
        phone: phone.trim(),
        createdAt: new Date().toISOString(),
        passwordHash: await sha256(e + ":" + password),
      };
      setUsers((prev) => [...prev, user]);
      setSessionId(user.id);
    },
    [users],
  );

  const logIn = useCallback<AuthContextValue["logIn"]>(
    async (email, password) => {
      const e = normEmail(email);
      const found = users.find((u) => u.email === e);
      if (!found || found.passwordHash !== (await sha256(e + ":" + password))) {
        throw new Error("That email and password don't match. Check them and try again.");
      }
      setSessionId(found.id);
    },
    [users],
  );

  const value = useMemo<AuthContextValue>(() => {
    const current = users.find((u) => u.id === sessionId);
    return {
      user: current ? strip(current) : null,
      signUp,
      logIn,
      logOut: () => setSessionId(null),
      updateProfile: ({ name, phone }) =>
        setUsers((prev) => prev.map((u) => (u.id === sessionId ? { ...u, name: name.trim(), phone: phone.trim() } : u))),
    };
  }, [users, sessionId, signUp, logIn]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
>>>>>>> 75cd753872a2616b6703381ac66cf69e23ac0062
}
