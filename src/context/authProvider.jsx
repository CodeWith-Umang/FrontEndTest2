import { createContext, useContext, useEffect, useState } from "react";
import { getToken, getUserData } from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();

    if (token) {
      try {
        const userData = getUserData();
        setUser(userData);
      } catch (err) {
        setUser(null);
      }
    }

    setLoading(false);
  }, []);

  const logoutAuth = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const loginAuth = (userData) => {
    setUser(userData);
    setLoading(false);
  };

  return (
    <AuthContext.Provider
      value={{
        loading,
        user,
        loginAuth,
        logoutAuth,
        isAuthenticated: user !== null,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be within AuthProvider");
  }

  return context;
};

// please check this code all the things are ok
