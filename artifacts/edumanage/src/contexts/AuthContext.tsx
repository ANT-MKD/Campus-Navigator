import { createContext, useContext, useState } from "react";

type Role = "admin" | "teacher" | "student";

interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

interface AuthContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  isAuthenticated: false,
  login: () => false,
  logout: () => {},
});

const DEMO_USERS: Record<string, User> = {
  "admin@edumanage.com": { id: "u1", name: "Ousmane DIALLO", email: "admin@edumanage.com", role: "admin" },
  "prof@edumanage.com": { id: "u2", name: "Cheikh FALL", email: "prof@edumanage.com", role: "teacher" },
  "etu@edumanage.com": { id: "u3", name: "Moussa SY", email: "etu@edumanage.com", role: "student" },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(
    () => DEMO_USERS["admin@edumanage.com"]
  );

  const login = (email: string, password: string): boolean => {
    if (password !== "demo123") return false;
    const user = DEMO_USERS[email.toLowerCase()];
    if (!user) return false;
    setCurrentUser(user);
    return true;
  };

  const logout = () => setCurrentUser(null);

  return (
    <AuthContext.Provider value={{ currentUser, isAuthenticated: !!currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
