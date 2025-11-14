import React, { createContext, useContext, useState, useEffect } from "react";
import type { Usuario, Familia } from "../types";
import { getCurrentUser, getFamiliesForUser } from "../lib/storage";

interface AuthContextType {
  user: Usuario | null;
  currentFamily: Familia | null;
  isAuthenticated: boolean;
  setUser: (user: Usuario | null) => void;
  setCurrentFamily: (family: Familia | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Usuario | null>(null);
  const [currentFamily, setCurrentFamily] = useState<Familia | null>(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      
      // Set first family as current
      const families = getFamiliesForUser(currentUser.idUsuario);
      if (families.length > 0) {
        setCurrentFamily(families[0]);
      }
    }
  }, []);

  const value = {
    user,
    currentFamily,
    isAuthenticated: !!user,
    setUser,
    setCurrentFamily,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
