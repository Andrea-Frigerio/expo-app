import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AuthContextType {
  isLoggedIn: boolean;
  login: (rememberMe?: boolean) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  // Check localStorage for existing login state on component mount
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem('mindtide-auth');
    return saved ? JSON.parse(saved) : false;
  });

  const login = (rememberMe: boolean = false) => {
    setIsLoggedIn(true);
    if (rememberMe) {
      localStorage.setItem('mindtide-auth', 'true');
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('mindtide-auth');
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
