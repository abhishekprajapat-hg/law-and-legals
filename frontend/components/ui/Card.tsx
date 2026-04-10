import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export const Card = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "rounded-3xl border border-border bg-surface/90 p-5 shadow-soft backdrop-blur-sm sm:p-6",
      className
    )}
    {...props}
  />
);
