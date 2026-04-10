"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, LogOut, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useAuth } from "@/hooks/useAuth";
import { DASHBOARD_NAVIGATION } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface NavbarProps {
  title: string;
  subtitle?: string;
  onMenuClick: () => void;
}

const getInitials = (value?: string) => {
  if (!value) {
    return "CF";
  }

  const words = value
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase());

  return words.join("") || "CF";
};

export const Navbar = ({ title, subtitle, onMenuClick }: NavbarProps) => {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const quickLinks = user ? DASHBOARD_NAVIGATION[user.role] : [];

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-black/90 backdrop-blur-xl">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:py-4 md:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            className="inline-flex rounded-2xl border border-border p-2 text-zinc-300 transition hover:border-white/30 hover:text-white lg:hidden"
            onClick={onMenuClick}
            type="button"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <p className="truncate text-base font-semibold text-white sm:text-lg">{title}</p>
            {subtitle ? (
              <p className="hidden truncate text-sm text-zinc-500 sm:block">{subtitle}</p>
            ) : (
              <p className="hidden text-sm text-zinc-500 sm:block">Legal operations workspace</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {user ? <Badge label={user.role} /> : null}

          {user ? (
            <div className="hidden items-center gap-3 rounded-2xl border border-border bg-black/40 px-3 py-2 lg:flex">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-xs font-semibold text-white">
                {getInitials(user.name)}
              </span>
              <div className="text-right">
                <p className="max-w-[180px] truncate text-sm font-medium text-white">{user.name}</p>
                <p className="max-w-[180px] truncate text-xs uppercase tracking-[0.2em] text-zinc-500">
                  {user.email}
                </p>
              </div>
            </div>
          ) : null}

          <Button className="gap-2 px-3 sm:px-4" variant="outline" onClick={logout}>
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Sign out</span>
          </Button>
        </div>
      </div>

      {quickLinks.length ? (
        <div className="hidden border-t border-border/80 px-8 py-2.5 lg:block">
          <nav className="flex items-center gap-2">
            {quickLinks.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition",
                    active
                      ? "border-white/20 bg-white text-black"
                      : "border-transparent bg-transparent text-zinc-300 hover:border-border hover:bg-surface hover:text-white"
                  )}
                  href={item.href}
                  key={item.href}
                >
                  <span>{item.label}</span>
                  <ArrowRight className={cn("h-3.5 w-3.5", active ? "opacity-100" : "opacity-60")} />
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
};
