import { createContext, useEffect, useState } from "react";

import api from "../services/api";

// Context objects are exported alongside their provider by design.
/* eslint-disable react-refresh/only-export-components */

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user")) || null; }
    catch { return null; }
  });

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (!storedToken || !storedToken.includes(".")) return;

    api.get("/auth/me", {
      headers: { Authorization: `Bearer ${storedToken}` },
    }).then(({ data }) => {
      setUser(data.user || null);
    }).catch(() => {
      localStorage.removeItem("token");
      setUser(null);
    });
  }, []);

  const login = (userData, token) => {
    localStorage.setItem("token", token);
    setUser(userData);
  };

  const savePreferences = async (preferences) => {
    const token = localStorage.getItem("token") || "";
    const nextUser = { ...(user || {}), preferences };

    if (token && token.includes(".")) {
      try {
        const { data } = await api.patch("/auth/me", { preferences }, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(data.user || nextUser);
        return data.user || nextUser;
      } catch (error) {
        console.warn("Falling back to local preference storage.", error);
      }
    }

    setUser(nextUser);
    localStorage.setItem("preferences", JSON.stringify(preferences));
    return nextUser;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        savePreferences,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
