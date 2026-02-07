
import React, { createContext, useContext, useMemo, useState } from "react";
import client from "../api/client";

const AuthContext = createContext(null);

function loadSession() {
  const access = localStorage.getItem("access") || "";
  const refresh = localStorage.getItem("refresh") || "";
  const userRaw = localStorage.getItem("auth_user");

  let user = null;
  if (userRaw) {
    try {
      user = JSON.parse(userRaw);
    } catch {
      user = null;
    }
  }

  return { access, refresh, user };
}

export function AuthProvider({ children }) {
  const initial = loadSession();
  const [user, setUser] = useState(initial.user);
  const [accessToken, setAccessToken] = useState(initial.access);

  async function login({ username, password }) {
    // SimpleJWT: POST /api/auth/token/
    // client.baseURL = http://127.0.0.1:8000/api
    const res = await client.post("/auth/token/", { username, password });

    const access = res.data?.access || "";
    const refresh = res.data?.refresh || "";

    if (!access) throw new Error("No access token returned from server.");

    // Save tokens under consistent keys used by axios interceptor
    localStorage.setItem("access", access);
    if (refresh) localStorage.setItem("refresh", refresh);

    // Optional: load user profile if you have /api/me/ on backend
    // If /me/ doesn't exist, we fall back to username-only user.
    let u = { username, role: "merchandiser" };

try {
  const me = await client.get("/me/");
  u = me.data || u;
} catch {
  // fallback: if backend has no /me/, treat Rebecca as admin
  if (String(username).toLowerCase() === "rebecca") {
    u = { username, role: "admin" };
  }
}


    localStorage.setItem("auth_user", JSON.stringify(u));
    setAccessToken(access);
    setUser(u);

    return u;
  }

  function logout() {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("auth_user");
    setAccessToken("");
    setUser(null);
  }

  const value = useMemo(
    () => ({ user, accessToken, login, logout }),
    [user, accessToken]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

