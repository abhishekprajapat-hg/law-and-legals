"use client";

import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => (
    <label className="flex w-full flex-col gap-2 text-sm text-zinc-200" htmlFor={id}>
      {label ? <span className="font-medium text-zinc-100">{label}</span> : null}
      <textarea
        ref={ref}
        id={id}
        className={cn(
          "min-h-[148px] w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-white/50 focus:bg-surfaceMuted",
          error ? "border-white/50" : "",
          className
        )}
        {...props}
      />
      {error ? <span className="text-xs text-zinc-400">{error}</span> : null}
    </label>
  )
);

Textarea.displayName = "Textarea";
