import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthTokens, User, UserRole } from "@/types";

type AuthState = {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  setAuth: (user: User, tokens: AuthTokens) => void;
  updateTokens: (tokens: AuthTokens) => void;
  logout: () => void;
  hasRole: (roles: UserRole[]) => boolean;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      tokens: null,
      isAuthenticated: false,
      setAuth: (user, tokens) => set({ user, tokens, isAuthenticated: true }),
      updateTokens: (tokens) => set({ tokens }),
      logout: () => set({ user: null, tokens: null, isAuthenticated: false }),
      hasRole: (roles) => {
        const role = get().user?.role;
        return Boolean(role && roles.includes(role));
      },
    }),
    { name: "lms-auth" },
  ),
);
