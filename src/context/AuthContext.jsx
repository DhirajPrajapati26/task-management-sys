import { createContext } from "react";
import { useState, useEffect } from "react";

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [errInfo, setErrInfo] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        setAuthLoading(true);
        setErrInfo(null);

        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/api/auth/me`,
          {
            credentials: "include",
          },
        );

        const data = await res.json();
        if (res.ok) {
          setUser(data.user ?? data);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setAuthLoading(false);
      }
    };

    checkAuth();
  }, []);

  const signup = async (email, password) => {
    const res = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/api/auth/signup`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      },
    );

    const data = await res.json();

    if (!res.ok) {
      setErrInfo(data.message);
      return;
    }

    await refreshUser();
    alert("Signed up successfully");
  };

  const login = async (email, password) => {
    const res = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/api/auth/login`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      },
    );

    const data = await res.json();

    if (!res.ok) {
      setErrInfo(data.message);
      return;
    }

    await refreshUser();
    alert("Logged in successfully");
  };

  const refreshUser = async () => {
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/auth/me`, {
      credentials: "include",
    });

    if (res.ok) {
      const data = await res.json();
      setUser(data.user ?? data);
    }
  };

  const logout = async () => {
    const res = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/api/auth/logout`,
      {
        method: "POST",
        credentials: "include",
      },
    );
    const data = await res.json();
    if (res.ok) {
      setUser(null);
      alert("logged out successfully");
    } else {
      setErrInfo(data.message);
    }
  };

  return (
    <AuthContext.Provider
      value={{ signup, login, user, errInfo, logout, authLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
};
export default AuthProvider;
