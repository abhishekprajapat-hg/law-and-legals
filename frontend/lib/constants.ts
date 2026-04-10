import type { CaseStatus, NavItem, Role } from "@/types";
import type { Route } from "next";

export const PRACTICE_CATEGORIES = [
  "Civil Litigation",
  "Corporate Law",
  "Family Law",
  "Property Disputes",
  "Criminal Defense",
  "Intellectual Property"
] as const;

export const CASE_STATUS_OPTIONS: Array<{ value: CaseStatus; label: string }> = [
  { value: "new", label: "New" },
  { value: "assigned", label: "Assigned" },
  { value: "in_progress", label: "In Progress" },
  { value: "closed", label: "Closed" }
];

export const DASHBOARD_NAVIGATION: Record<Role, NavItem[]> = {
  client: [
    {
      label: "Dashboard",
      href: "/dashboard",
      description: "Case activity"
    },
    {
      label: "My Cases",
      href: "/cases",
      description: "Track submissions"
    },
    {
      label: "Chat",
      href: "/chat",
      description: "Message your advocate"
    },
    {
      label: "Submit Case",
      href: "/submit-case",
      description: "Create a new legal request"
    }
  ],
  advocate: [
    {
      label: "Dashboard",
      href: "/advocate/dashboard",
      description: "Assigned workload"
    },
    {
      label: "Assigned Cases",
      href: "/advocate/assigned-cases",
      description: "Manage active matters"
    },
    {
      label: "Chat",
      href: "/chat",
      description: "Collaborate with clients"
    }
  ],
  admin: [
    {
      label: "Dashboard",
      href: "/admin/dashboard",
      description: "Firm analytics"
    },
    {
      label: "Manage Advocates",
      href: "/admin/advocates",
      description: "Availability and categories"
    },
    {
      label: "Manage Leads",
      href: "/admin/leads",
      description: "Assignment oversight"
    }
  ]
};

export const DEFAULT_ROUTE_BY_ROLE: Record<Role, Route> = {
  client: "/dashboard",
  advocate: "/advocate/dashboard",
  admin: "/admin/dashboard"
};

export const LOGIN_ROUTE_BY_ROLE: Record<Role, Route> = {
  client: "/login",
  advocate: "/advocate/login",
  admin: "/admin/login"
};

export const getLoginRouteForPath = (pathname: string): Route => {
  if (pathname.startsWith("/admin")) {
    return LOGIN_ROUTE_BY_ROLE.admin;
  }

  if (pathname.startsWith("/advocate")) {
    return LOGIN_ROUTE_BY_ROLE.advocate;
  }

  return LOGIN_ROUTE_BY_ROLE.client;
};
