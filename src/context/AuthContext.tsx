/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { User } from "../models/User";
import { readCurrentUser } from "../services/userService";

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | undefined;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function isTokenValid(token: string | null): boolean {
  if (!token) {
    return false;
  }

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const isExpired = payload.exp * 1000 < Date.now();
    if (isExpired) {
      localStorage.removeItem("access_token");
      return false;
    }
    return true;
  } catch {
    localStorage.removeItem("access_token");
    return false;
  }
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return isTokenValid(localStorage.getItem("access_token"));
  });
  const [user, setUser] = useState<User | undefined>();

  const login = async (token: string) => {
    localStorage.setItem("access_token", token);
    setIsAuthenticated(true);
    const data = await readCurrentUser();
    setUser({ email: data.email, role: data.role });
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    setIsAuthenticated(false);
    setUser(undefined);
  };

  useEffect(() => {
    const fetchUser = async () => {
      const data = await readCurrentUser();
      setUser({ email: data.email, role: data.role });
    };
    fetchUser();
  }, [isAuthenticated]);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  return context;
};
