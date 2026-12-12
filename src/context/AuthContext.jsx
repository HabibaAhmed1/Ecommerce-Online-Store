
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  login,
  getCurrentUser,
} from "../api/auth.api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() =>
    localStorage.getItem("token")
  );

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch current user when the app starts
  useEffect(() => {
    const fetchUser = async () => {
      if (!token) {
        setUser(null);
        localStorage.removeItem("user");
        setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();

        const currentUser = response.data?.user;

        setUser(currentUser || null);

        if (currentUser) {
          localStorage.setItem(
            "user",
            JSON.stringify(currentUser)
          );
        }
      } catch (error) {
        console.error(
          "Failed to fetch current user:",
          error.response?.data || error.message
        );

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token]);

  // Login
  const handleLogin = async (email, password) => {
    const response = await login({
      email,
      password,
    });

    const data = response.data?.data || response.data;

    const receivedToken =
      data?.token ||
      data?.accessToken ||
      data?.access_token;

    if (!receivedToken) {
      throw new Error("Token not found in login response");
    }

    localStorage.setItem("token", receivedToken);

    setLoading(true);
    setToken(receivedToken);

    // Use user returned from login if available
    if (data?.user) {
      setUser(data.user);

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );
    }

    return response;
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
    setLoading(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(token),
        login: handleLogin,
        logout: handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
