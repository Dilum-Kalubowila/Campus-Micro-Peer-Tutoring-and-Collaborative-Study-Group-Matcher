
import {
  createContext,
  useContext,
  useState
} from "react";

import { api } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  function clearAuth() {
    setToken(null);
    setUser(null);
  }

  async function login(email, password) {
    const result = await api(
      "/auth/login",
      "POST",
      { email, password }
    );

    setToken(result.data.accessToken);
    setUser(result.data.user);
  }

  async function logout() {
    try {
      await api(
        "/auth/logout",
        "POST",
        undefined,
        token
      );
    } catch (error) {
      if (error.status !== 401) {
        throw error;
      }
    }

    clearAuth();
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        setUser,
        login,
        logout,
        clearAuth
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
