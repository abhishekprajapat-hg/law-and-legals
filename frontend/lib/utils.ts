import { clsx, type ClassValue } from "clsx";
import { format } from "date-fns";
import { twMerge } from "tailwind-merge";
import type { CaseStatus, User } from "@/types";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const formatDate = (value?: string) => {
  if (!value) {
    return "N/A";
  }

  return format(new Date(value), "dd MMM yyyy, hh:mm a");
};

export const getStatusLabel = (status: CaseStatus) => {
  if (status === "in_progress") {
    return "In Progress";
  }

  return status.charAt(0).toUpperCase() + status.slice(1);
};

export const getStatusTone = (status: CaseStatus) => {
  switch (status) {
    case "new":
      return "bg-white/5 text-white border-white/10";
    case "assigned":
      return "bg-zinc-900 text-zinc-100 border-zinc-700";
    case "in_progress":
      return "bg-zinc-800 text-zinc-100 border-zinc-600";
    case "closed":
      return "bg-black text-zinc-300 border-zinc-800";
    default:
      return "bg-zinc-950 text-zinc-100 border-zinc-800";
  }
};

export const getAvailabilityTone = (available: boolean) =>
  available
    ? "bg-white text-black border-white"
    : "bg-zinc-950 text-zinc-300 border-zinc-800";

export const parseCategoryInput = (value: string) =>
  value
    .split(",")
    .map((category) => category.trim())
    .filter(Boolean);

export const stringifyCategories = (categories: string[]) => categories.join(", ");

export const extractUser = (value: User | string | null | undefined) => {
  if (!value || typeof value === "string") {
    return null;
  }

  return value;
};
