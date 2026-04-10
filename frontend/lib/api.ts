"use client";

import axios from "axios";
import type {
  AdminAnalyticsResponse,
  CaseRecord,
  ChatbotResponse,
  ChatMessage,
  DashboardSummaryResponse,
  User
} from "@/types";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
const DEFAULT_CACHE_TTL_MS = 15_000;

type CacheEntry<T> = {
  expiresAt: number;
  value: T;
};

const responseCache = new Map<string, CacheEntry<unknown>>();

const serializeParams = (params?: Record<string, unknown>) => {
  if (!params) {
    return "";
  }

  return Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .sort(([firstKey], [secondKey]) => firstKey.localeCompare(secondKey))
    .map(([key, value]) => `${key}:${String(value)}`)
    .join("|");
};

const getCachedValue = <T,>(key: string) => {
  const cachedEntry = responseCache.get(key);

  if (!cachedEntry) {
    return null;
  }

  if (cachedEntry.expiresAt <= Date.now()) {
    responseCache.delete(key);
    return null;
  }

  return cachedEntry.value as T;
};

const setCachedValue = <T,>(key: string, value: T, ttlMs = DEFAULT_CACHE_TTL_MS) => {
  responseCache.set(key, {
    expiresAt: Date.now() + ttlMs,
    value
  });
};

const withCache = async <T,>(
  key: string,
  fetcher: () => Promise<T>,
  ttlMs = DEFAULT_CACHE_TTL_MS
) => {
  const cachedValue = getCachedValue<T>(key);

  if (cachedValue) {
    return cachedValue;
  }

  const value = await fetcher();
  setCachedValue(key, value, ttlMs);
  return value;
};

const invalidateCache = (...prefixes: string[]) => {
  if (!prefixes.length) {
    responseCache.clear();
    return;
  }

  for (const cacheKey of responseCache.keys()) {
    if (prefixes.some((prefix) => cacheKey.startsWith(prefix))) {
      responseCache.delete(cacheKey);
    }
  }
};

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = window.localStorage.getItem("legal-auth-token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

export const extractApiError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || "Something went wrong. Please try again.";
  }

  return "Something went wrong. Please try again.";
};

export const authApi = {
  login: async (payload: { email: string; password: string }) => {
    const response = await api.post<{ token: string; user: User }>("/auth/login", payload);
    invalidateCache("auth:me");
    return response.data;
  },
  signup: async (payload: { name: string; email: string; password: string }) => {
    const response = await api.post<{ token: string; user: User }>("/auth/signup", payload);
    invalidateCache("auth:me");
    return response.data;
  },
  me: async () => {
    return withCache(
      "auth:me",
      async () => {
        const response = await api.get<{ user: User }>("/auth/me");
        return response.data;
      },
      5_000
    );
  }
};

export const caseApi = {
  create: async (payload: { category: string; description: string }) => {
    const response = await api.post<{ case: CaseRecord; message: string }>("/cases", payload);
    invalidateCache(
      "cases:list",
      "cases:summary",
      "advocates:assignedCases",
      "advocates:dashboard",
      "admin:dashboard",
      "admin:leads"
    );
    return response.data;
  },
  list: async (params?: { status?: string; category?: string }) => {
    const cacheKey = `cases:list:${serializeParams(params)}`;
    return withCache(cacheKey, async () => {
      const response = await api.get<{ cases: CaseRecord[] }>("/cases", { params });
      return response.data;
    });
  },
  summary: async () => {
    return withCache("cases:summary", async () => {
      const response = await api.get<DashboardSummaryResponse>("/cases/summary");
      return response.data;
    });
  },
  updateStatus: async (caseId: string, status: string) => {
    const response = await api.patch<{ case: CaseRecord; message: string }>(
      `/cases/${caseId}/status`,
      { status }
    );
    invalidateCache(
      "cases:list",
      "cases:summary",
      "advocates:assignedCases",
      "advocates:dashboard",
      "admin:dashboard",
      "admin:leads",
      `chat:messages:${caseId}`
    );
    return response.data;
  },
  reassign: async (caseId: string, advocateId: string) => {
    const response = await api.patch<{ case: CaseRecord; message: string }>(
      `/cases/${caseId}/reassign`,
      { advocateId }
    );
    invalidateCache(
      "cases:list",
      "cases:summary",
      "advocates:assignedCases",
      "advocates:dashboard",
      "admin:dashboard",
      "admin:leads",
      `chat:messages:${caseId}`
    );
    return response.data;
  }
};

export const advocateApi = {
  dashboard: async () => {
    return withCache("advocates:dashboard", async () => {
      const response = await api.get<DashboardSummaryResponse>("/advocates/dashboard");
      return response.data;
    });
  },
  assignedCases: async () => {
    return withCache("advocates:assignedCases", async () => {
      const response = await api.get<{ cases: CaseRecord[] }>("/advocates/assigned-cases");
      return response.data;
    });
  },
  updateAvailability: async (availability: boolean) => {
    const response = await api.patch<{ user: User; message: string }>("/advocates/availability", {
      availability
    });
    invalidateCache("advocates:dashboard", "admin:dashboard", "admin:advocates");
    return response.data;
  }
};

export const adminApi = {
  dashboard: async () => {
    return withCache("admin:dashboard", async () => {
      const response = await api.get<AdminAnalyticsResponse>("/admin/dashboard");
      return response.data;
    });
  },
  advocates: async () => {
    return withCache("admin:advocates", async () => {
      const response = await api.get<{ advocates: User[] }>("/admin/advocates");
      return response.data;
    });
  },
  createAdvocate: async (payload: {
    name: string;
    email: string;
    password: string;
    categories: string[];
    availability: boolean;
  }) => {
    const response = await api.post<{ advocate: User; message: string }>("/admin/advocates", payload);
    invalidateCache("admin:advocates", "admin:dashboard");
    return response.data;
  },
  updateAdvocate: async (
    advocateId: string,
    payload: { name?: string; categories?: string[]; availability?: boolean }
  ) => {
    const response = await api.patch<{ advocate: User; message: string }>(
      `/admin/advocates/${advocateId}`,
      payload
    );
    invalidateCache("admin:advocates", "admin:dashboard");
    return response.data;
  },
  leads: async (params?: { status?: string; category?: string }) => {
    const cacheKey = `admin:leads:${serializeParams(params)}`;
    return withCache(cacheKey, async () => {
      const response = await api.get<{ leads: CaseRecord[] }>("/admin/leads", { params });
      return response.data;
    });
  }
};

export const chatApi = {
  messages: async (caseId: string) => {
    return withCache(
      `chat:messages:${caseId}`,
      async () => {
        const response = await api.get<{ messages: ChatMessage[] }>(`/chat/cases/${caseId}/messages`);
        return response.data;
      },
      5_000
    );
  },
  sendMessage: async (caseId: string, message: string) => {
    const response = await api.post<{ data: ChatMessage; message: string }>(
      `/chat/cases/${caseId}/messages`,
      { message }
    );
    invalidateCache(`chat:messages:${caseId}`);
    return response.data;
  }
};

export const chatbotApi = {
  ask: async (message: string) => {
    const response = await api.post<ChatbotResponse>("/chatbot", { message });
    return response.data;
  }
};
