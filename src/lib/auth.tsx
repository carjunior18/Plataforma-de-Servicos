import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

// NOTE: Auth mock baseado em localStorage. Pronto para ser substituído por Supabase.
// Quando o Supabase estiver conectado, troque as funções abaixo por chamadas
// a supabase.auth.signInWithPassword / signUp e armazene a sessão real.

export type UserRole = "cliente" | "prestador";

export interface AppUser {
  id: string;
  nome: string;
  email: string;
  role: UserRole;
  telefone?: string;
  categoria?: string; // para prestadores
  cidade?: string;
  bio?: string;
}

interface AuthContextType {
  user: AppUser | null;
  loading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  register: (data: Omit<AppUser, "id"> & { password: string }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);
const STORAGE_KEY = "servicehub:user";
const USERS_DB_KEY = "servicehub:users";

function readUsers(): Array<AppUser & { password: string }> {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(USERS_DB_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeUsers(users: Array<AppUser & { password: string }>) {
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {}
    setLoading(false);
  }, []);

  const login: AuthContextType["login"] = async (email, password, role) => {
    const users = readUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.role === role,
    );
    if (!found) throw new Error("Credenciais inválidas ou tipo de conta incorreto.");
    const { password: _p, ...safe } = found;
    setUser(safe);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
  };

  const register: AuthContextType["register"] = async (data) => {
    const users = readUsers();
    if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
      throw new Error("E-mail já cadastrado.");
    }
    const newUser = { ...data, id: crypto.randomUUID() };
    users.push(newUser);
    writeUsers(users);
    const { password: _p, ...safe } = newUser;
    setUser(safe);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth precisa estar dentro de AuthProvider");
  return ctx;
}
