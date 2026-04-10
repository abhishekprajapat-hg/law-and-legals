import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const stylesByVariant: Record<ButtonVariant, string> = {
  primary:
    "bg-white text-black hover:bg-zinc-200 focus-visible:ring-white/60 disabled:bg-zinc-500 disabled:text-zinc-900",
  outline:
    "border border-border bg-transparent text-white hover:border-white hover:bg-white/5 focus-visible:ring-white/30 disabled:border-zinc-700 disabled:text-zinc-600",
  ghost:
    "bg-transparent text-zinc-300 hover:bg-white/5 hover:text-white focus-visible:ring-white/20 disabled:text-zinc-600"
};

export const getButtonClasses = (variant: ButtonVariant = "primary", className?: string) =>
  cn(
    "inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 disabled:cursor-not-allowed",
    stylesByVariant[variant],
    className
  );

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={getButtonClasses(variant, className)}
      {...props}
    />
  )
);

Button.displayName = "Button";
