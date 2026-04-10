import type { Route } from "next";

export type Role = "client" | "advocate" | "admin";

export type CaseStatus = "new" | "assigned" | "in_progress" | "closed";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  categories: string[];
  availability: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CaseRecord {
  _id: string;
  clientId: User | string;
  advocateId: User | string | null;
  category: string;
  description: string;
  status: CaseStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  _id: string;
  caseId: string;
  senderId: User | string;
  message: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardSummaryResponse {
  summary: {
    totalCases: number;
    new: number;
    assigned: number;
    in_progress: number;
    closed: number;
  };
  recentCases: CaseRecord[];
}

export interface AdminAnalyticsResponse {
  caseCounts: {
    total: number;
    new: number;
    assigned: number;
    in_progress: number;
    closed: number;
  };
  advocateStats: {
    total: number;
    available: number;
    unavailable: number;
  };
  categoryBreakdown: Array<{
    _id: string;
    count: number;
  }>;
  recentLeads: CaseRecord[];
}

export type ChatbotCategory = "criminal" | "civil" | "property" | "divorce" | "corporate";

export interface ChatbotResponse {
  category: ChatbotCategory;
  reply: string;
}

export interface NavItem {
  label: string;
  href: Route;
  description: string;
}
