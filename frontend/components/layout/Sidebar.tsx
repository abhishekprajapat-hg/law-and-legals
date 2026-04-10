"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { DASHBOARD_NAVIGATION } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export const Sidebar = ({ open, onClose }: SidebarProps) => {
  const pathname = usePathname();
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  const items = DASHBOARD_NAVIGATION[user.role];

  return (
    <>
      <div
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-30 bg-black/70 transition lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-[min(20rem,calc(100vw-1rem))] overflow-y-auto border-r border-border bg-black/95 px-4 py-5 transition duration-300 sm:px-5 sm:py-6 lg:static lg:w-80 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="mb-8 flex items-center justify-between sm:mb-10">
          <div>
            <p className="font-serif text-2xl text-white sm:text-3xl">CounselFlow</p>
            <p className="mt-2 text-xs uppercase tracking-[0.26em] text-zinc-500">
              Legal Lead Management
            </p>
          </div>
          <button
            className="rounded-full border border-border p-2 text-zinc-400 transition hover:border-white/30 hover:text-white lg:hidden"
            onClick={onClose}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <nav className="space-y-2">
          {items.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                className={cn(
                  "block rounded-3xl border px-4 py-3.5 transition sm:py-4",
                  active
                    ? "border-white/20 bg-white/10"
                    : "border-transparent bg-transparent hover:border-border hover:bg-surface"
                )}
                href={item.href}
                onClick={onClose}
              >
                <p className="text-sm font-semibold text-white">{item.label}</p>
                <p className="mt-1 text-xs text-zinc-500">{item.description}</p>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};
