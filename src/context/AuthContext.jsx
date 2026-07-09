import { createContext, useContext, useEffect, useState } from "react";
import client, { tokenStore } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount, if we have a token, fetch the current user to restore session.
  useEffect(() => {
    async function loadUser() {
      if (!tokenStore.access) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await client.get("/auth/me/");
        setUser(data);
      } catch {
        tokenStore.clear();
      } finally {
        setLoading(false);
      }
    }
    loadUser();
  }, []);

  async function login(username, password) {
    const { data } = await client.post("/auth/login/", { username, password });
    tokenStore.set({ access: data.access, refresh: data.refresh });
    const me = await client.get("/auth/me/");
    setUser(me.data);
  }

  async function register(username, email, password) {
    await client.post("/auth/register/", { username, email, password });
  }

  function logout() {
    tokenStore.clear();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
