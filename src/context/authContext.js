import { createContext, useEffect, useState } from "react";
import authService from "../services/authService";
import { useNavigate } from "react-router-dom";
export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (token && user) {
      setCurrentUser(JSON.parse(user));
    }

    setLoading(false);
  }, []);

  const login = async (credentials) => {
    const data = await authService.login(credentials);

    localStorage.setItem("token", data.token);

    localStorage.setItem("user", JSON.stringify(data.user));

    setCurrentUser(data.user);
    navigate("/");
  };

  const register = async (body) => {
    const data = await authService.register(body);

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    setCurrentUser(data.user);
    navigate("/")
  };

  const logout = async () => {
    await authService.logout();

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,

        loading,

        login,

        register,

        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
