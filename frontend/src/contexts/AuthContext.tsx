import React, { createContext, useState, useContext, ReactNode, useEffect } from "react";

interface AuthState {
  isAuthenticated: boolean;
  user?: any;
  accessToken?: string;
  refreshToken?: string;
}

interface AuthContextType extends AuthState {
  isHydrated: boolean;
  login: (payload: { user: any; tokens: { accessToken: string; refreshToken: string } }) => void;
  logout: () => void;
  // Legacy support for existing code
  token: string | null;
  role: string | null;
  username: string | null;
  setToken: (token: string | null) => void;
  setRole: (role: string | null) => void;
  setUsername: (username: string | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: undefined,
    accessToken: undefined,
    refreshToken: undefined,
  });
  const [isHydrated, setIsHydrated] = useState(false);

  // Legacy state for backward compatibility
  const [token, setTokenState] = useState<string | null>(null);
  const [role, setRoleState] = useState<string | null>(null);
  const [username, setUsernameState] = useState<string | null>(null);

  useEffect(() => {
    // Hydrate from localStorage on app mount
    const accessToken = localStorage.getItem("bbx_access");
    const refreshToken = localStorage.getItem("bbx_refresh");
    const userStr = localStorage.getItem("bbx_user");
    
    // Legacy support
    const savedToken = localStorage.getItem("token");
    const savedRole = localStorage.getItem("role");
    const savedUsername = localStorage.getItem("username");

    if (accessToken && userStr) {
      try {
        const user = JSON.parse(userStr);
        setAuthState({
          isAuthenticated: true,
          user,
          accessToken,
          refreshToken: refreshToken || undefined,
        });
      } catch (error) {
        console.error("Failed to parse user data:", error);
        // Clear corrupted data
        localStorage.removeItem("bbx_user");
        localStorage.removeItem("bbx_access");
        localStorage.removeItem("bbx_refresh");
      }
    }

    // Legacy hydration
    if (savedToken) setTokenState(savedToken);
    if (savedRole) setRoleState(savedRole);
    if (savedUsername) setUsernameState(savedUsername);

    setIsHydrated(true);
  }, []);

  const login = (payload: { user: any; tokens: { accessToken: string; refreshToken: string } }) => {
    const { user, tokens } = payload;
    
    // Persist to localStorage
    localStorage.setItem("bbx_access", tokens.accessToken);
    localStorage.setItem("bbx_refresh", tokens.refreshToken);
    localStorage.setItem("bbx_user", JSON.stringify(user));
    
    // Update state
    setAuthState({
      isAuthenticated: true,
      user,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    });
  };

  const logout = () => {
    // Clear new auth system
    setAuthState({
      isAuthenticated: false,
      user: undefined,
      accessToken: undefined,
      refreshToken: undefined,
    });
    localStorage.removeItem("bbx_access");
    localStorage.removeItem("bbx_refresh");
    localStorage.removeItem("bbx_user");

    // Clear legacy auth system
    setTokenState(null);
    setRoleState(null);
    setUsernameState(null);
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("username");
  };

  // Legacy setters for backward compatibility
  const setToken = (token: string | null) => {
    setTokenState(token);
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  };

  const setRole = (role: string | null) => {
    setRoleState(role);
    if (role) localStorage.setItem("role", role);
    else localStorage.removeItem("role");
  };

  const setUsername = (username: string | null) => {
    setUsernameState(username);
    if (username) localStorage.setItem("username", username);
    else localStorage.removeItem("username");
  };

  return (
    <AuthContext.Provider value={{
      ...authState,
      isHydrated,
      login,
      logout,
      // Legacy support
      token,
      role,
      username,
      setToken,
      setRole,
      setUsername,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
