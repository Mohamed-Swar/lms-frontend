import { api, enableMockFallback } from "@/services/api";
import { mockUsers } from "@/data/mock";
import type { AuthResponse, UserRole } from "@/types";

export type LoginCredentials = {
  email: string;
  password: string;
  role: UserRole;
};

export type RegisterPayload = LoginCredentials & {
  name: string;
};

function createMockAuth(role: UserRole, email?: string, name?: string): AuthResponse {
  const fallbackUser = mockUsers.find((user) => user.role === role) ?? mockUsers[0];
  const user = {
    ...fallbackUser,
    email: email || fallbackUser.email,
    name: name || fallbackUser.name,
  };

  return {
    user,
    tokens: {
      accessToken: `mock-access-token-${role}`,
      refreshToken: `mock-refresh-token-${role}`,
    },
  };
}

async function withMockFallback<T>(request: Promise<{ data: T }>, fallback: T) {
  if (enableMockFallback) {
    await new Promise((resolve) => window.setTimeout(resolve, 450));
    return fallback;
  }

  try {
    return (await request).data;
  } catch (error) {
    throw error;
  }
}

export const authService = {
  async login(credentials: LoginCredentials) {
    return withMockFallback(
      api.post<AuthResponse>("/auth/login", credentials),
      createMockAuth(credentials.role, credentials.email),
    );
  },

  async register(payload: RegisterPayload) {
    return withMockFallback(
      api.post<AuthResponse>("/auth/register", payload),
      createMockAuth(payload.role, payload.email, payload.name),
    );
  },
};
