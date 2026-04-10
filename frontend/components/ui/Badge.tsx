import { cn, getAvailabilityTone, getStatusLabel, getStatusTone } from "@/lib/utils";
import type { CaseStatus } from "@/types";

interface BadgeProps {
  label?: string;
  status?: CaseStatus;
  availability?: boolean;
}

export const Badge = ({ label, status, availability }: BadgeProps) => {
  const content =
    label || (typeof availability === "boolean" ? (availability ? "Available" : "Unavailable") : "");

  const styles =
    typeof availability === "boolean"
      ? getAvailabilityTone(availability)
      : status
        ? getStatusTone(status)
        : "bg-zinc-900 text-zinc-200 border-zinc-800";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]",
        styles
      )}
    >
      {status ? getStatusLabel(status) : content}
    </span>
  );
};
