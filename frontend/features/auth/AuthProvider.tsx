"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren
} from "react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { authApi, extractApiError } from "@/lib/api";
import { LOGIN_ROUTE_BY_ROLE } from "@/lib/constants";
import type { User } from "@/types";

type AuthContextValue = {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (payload: { email: string; password: string }, expectedRole?: User["role"]) => Promise<User>;
  signup: (payload: { name: string; email: string; password: string }) => Promise<User>;
  logout: () => void;
  refreshUser: () => Promise<User | null>;
  setSession: (token: string, user: User) => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

const TOKEN_KEY = "legal-auth-token";
const USER_KEY = "legal-auth-user";

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const persistSession = useCallback((nextToken: string, nextUser: User) => {
    window.localStorage.setItem(TOKEN_KEY, nextToken);
    window.localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const clearSession = useCallback(() => {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const response = await authApi.me();
      setUser(response.user);
      window.localStorage.setItem(USER_KEY, JSON.stringify(response.user));
      return response.user;
    } catch (error) {
      clearSession();
      return null;
    }
  }, [clearSession]);

  useEffect(() => {
    const cachedToken = window.localStorage.getItem(TOKEN_KEY);
    const cachedUser = window.localStorage.getItem(USER_KEY);

    if (!cachedToken) {
      setIsLoading(false);
      return;
    }

    setToken(cachedToken);
    let hasCachedUser = false;

    if (cachedUser) {
      try {
        setUser(JSON.parse(cachedUser) as User);
        hasCachedUser = true;
      } catch (error) {
        window.localStorage.removeItem(USER_KEY);
      }
    }

    if (hasCachedUser) {
      // Render immediately from local cache, then validate the session in background.
      setIsLoading(false);
      void refreshUser();
      return;
    }

    refreshUser().finally(() => {
      setIsLoading(false);
    });
  }, [refreshUser]);

  const login = useCallback(
    async (payload: { email: string; password: string }, expectedRole?: User["role"]) => {
      try {
        const response = await authApi.login(payload);

        if (expectedRole && response.user.role !== expectedRole) {
          const portalNames: Record<User["role"], string> = {
            client: "client",
            advocate: "advocate",
            admin: "admin"
          };

          throw new Error(
            `This login is only for ${portalNames[expectedRole]} accounts. Please use the correct portal.`
          );
        }

        persistSession(response.token, response.user);
        return response.user;
      } catch (error) {
        if (error instanceof Error && !("isAxiosError" in error)) {
          throw error;
        }

        throw new Error(extractApiError(error));
      }
    },
    [persistSession]
  );

  const signup = useCallback(
    async (payload: { name: string; email: string; password: string }) => {
      try {
        const response = await authApi.signup(payload);
        persistSession(response.token, response.user);
        return response.user;
      } catch (error) {
        throw new Error(extractApiError(error));
      }
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    const nextRoute = user ? LOGIN_ROUTE_BY_ROLE[user.role] : ("/login" as Route);
    clearSession();
    router.push(nextRoute);
  }, [clearSession, router, user]);

  const value = useMemo(
    () => ({
      user,
      token,
      isLoading,
      login,
      signup,
      logout,
      refreshUser,
      setSession: persistSession
    }),
    [isLoading, login, logout, persistSession, refreshUser, signup, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
