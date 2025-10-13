import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import api from "~/lib/api";

interface AuthContextType {
  accessToken: string | null;
  refreshToken: string | null;
  user: any;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}
interface User {
  name: string;
  email: string;
  id: number;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check Sessionnya
    const checkUserSession = async () => {
      const token = localStorage.getItem("accessToken");
      if (token) {
        try {
          const response = await api.get<User>("/users/me");
          setUser(response.data);
        } catch (e) {
          console.error("Session token is Invalid, Logging Out");
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
        }
      }
      setLoading(false);
    };

    checkUserSession();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const loginApiPromise = api.post("/auth/login", { email, password });
      const timerPromise = new Promise((resolve) => setTimeout(resolve, 2000)); 

  
      const [loginResponse] = await Promise.all([loginApiPromise, timerPromise]);
      const { accessToken, refreshToken } = loginResponse.data;
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      // Langsung fetch data user setelah login berhasil
      const userResponse = await api.get<User>("/users/me");
      setUser(userResponse.data);
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setAccessToken(null);
    setRefreshToken(null);
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  };

  const authContextValue: AuthContextType = {
    accessToken,
    refreshToken,
    user,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext value={authContextValue}>{children}</AuthContext>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
