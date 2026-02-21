import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from "@/services/authService";
import { initializeDatabase } from "@/services/db";
import { AuthContextType, User } from "@/types";
import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeApp();
  }, []);

  async function initializeApp() {
    try {
      // Initialize database first
      await initializeDatabase();
      // Then load user
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.error("Error initializing app:", error);
    } finally {
      setLoading(false);
    }
  }

  async function signIn(username: string, password: string) {
    const user = await loginUser(username, password);
    setUser(user);
  }

  async function signUp(username: string, password: string) {
    const user = await registerUser(username, password);
    setUser(user);
  }

  async function signOut() {
    await logoutUser();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
