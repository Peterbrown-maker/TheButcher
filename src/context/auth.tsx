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
}
