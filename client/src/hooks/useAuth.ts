import { create } from "zustand";
import { api } from "../lib/api";

interface User {
  id: number;
  username: string;
  email: string;
  avatarUrl?: string;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  loading: true,
  login: async (email, password) => {
    const { user } = await api.auth.login({ email, password });
    set({ user });
  },
  register: async (username, email, password) => {
    const { user } = await api.auth.register({ username, email, password });
    set({ user });
  },
  logout: async () => {
    await api.auth.logout();
    set({ user: null });
  },
  checkAuth: async () => {
    try {
      const { user } = await api.auth.me();
      set({ user, loading: false });
    } catch {
      set({ user: null, loading: false });
    }
  },
}));
