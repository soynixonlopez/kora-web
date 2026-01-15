"use client";

import { useState, useEffect } from "react";
import { User } from "@/lib/mockData";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("curaweb_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email: string, password: string) => {
    // Mock login - en producción esto sería una llamada API
    const mockUser: User = {
      id: "1",
      name: "Juan Pérez",
      email: email,
      role: email === "admin@curaweb.com" ? "admin" : "user",
      membership: {
        id: "m1",
        plan: "premium",
        status: "active",
        startDate: "2024-01-01",
        endDate: "2024-12-31",
        hoursUsed: 45,
        hoursLimit: 100,
      },
    };

    localStorage.setItem("curaweb_user", JSON.stringify(mockUser));
    setUser(mockUser);
    return mockUser;
  };

  const register = (name: string, email: string, password: string) => {
    const newUser: User = {
      id: Date.now().toString(),
      name: name,
      email: email,
      role: "user",
    };

    localStorage.setItem("curaweb_user", JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  };

  const logout = () => {
    localStorage.removeItem("curaweb_user");
    setUser(null);
  };

  return {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };
}
