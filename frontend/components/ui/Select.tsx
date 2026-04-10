"use client";

import { forwardRef, type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ children, className, label, error, id, ...props }, ref) => (
    <label className="flex w-full flex-col gap-2 text-sm text-zinc-200" htmlFor={id}>
      {label ? <span className="font-medium text-zinc-100">{label}</span> : null}
      <select
        ref={ref}
        id={id}
        className={cn(
          "w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-white outline-none transition focus:border-white/50 focus:bg-surfaceMuted",
          error ? "border-white/50" : "",
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error ? <span className="text-xs text-zinc-400">{error}</span> : null}
    </label>
  )
);

Select.displayName = "Select";
