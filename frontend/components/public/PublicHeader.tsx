"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, FilePlus2, LayoutDashboard, LogIn, Menu, PhoneCall, X } from "lucide-react";
import { getButtonClasses } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { DEFAULT_ROUTE_BY_ROLE } from "@/lib/constants";
import { CONTACT_INFO, FIRM_NAME, PUBLIC_NAV_LINKS } from "@/lib/publicSiteContent";
import { cn } from "@/lib/utils";

const NAV_ITEMS_TO_HIDE = new Set(["Internships", "FAQ", "About Us"]);

const isNavActive = (pathname: string, href: string) => {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
};

export const PublicHeader = () => {
  const pathname = usePathname();
  const { user, isLoading } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dashboardRoute = user ? DEFAULT_ROUTE_BY_ROLE[user.role] : null;
  const isAuthenticated = !isLoading && Boolean(dashboardRoute);
  const visibleNavLinks = PUBLIC_NAV_LINKS.filter((item) => !NAV_ITEMS_TO_HIDE.has(item.label));

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-border bg-black/90 backdrop-blur-xl transition-shadow",
        isScrolled ? "shadow-[0_18px_55px_rgba(0,0,0,0.75)]" : ""
      )}
    >
      <div className="border-b border-border/80 bg-surfaceMuted/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs text-zinc-400 md:px-8">
          <div className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
            <p className="hidden sm:block">Available for urgent legal consultations</p>
            <p className="sm:hidden">Urgent consultations open</p>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <p className="truncate">{CONTACT_INFO.email}</p>
            <p>{CONTACT_INFO.phone}</p>
            <p className="hidden md:block">{CONTACT_INFO.serviceHours}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-3 px-4 py-3 md:px-8 md:py-4">
        <Link className="whitespace-nowrap font-[family:var(--font-display)] text-2xl text-white md:text-3xl" href="/">
          {FIRM_NAME}
        </Link>

        <nav className="hidden max-w-[52vw] flex-1 items-center gap-1 overflow-x-auto rounded-2xl border border-border bg-black/40 p-1 [scrollbar-width:none] lg:flex [&::-webkit-scrollbar]:hidden">
          {visibleNavLinks.map((item) => {
            const active = isNavActive(pathname, item.href);

            return (
              <Link
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-xl border px-3 py-2 text-sm transition",
                  active
                    ? "border-white/25 bg-white text-black"
                    : "border-transparent text-zinc-300 hover:border-border hover:bg-surface hover:text-white"
                )}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
          {isAuthenticated && dashboardRoute ? (
            <>
              <Link className={getButtonClasses("outline", "gap-2")} href={dashboardRoute}>
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
              <Link className={getButtonClasses("primary", "gap-2")} href="/submit-case">
                <FilePlus2 className="h-4 w-4" />
                Submit Case
              </Link>
            </>
          ) : (
            <>
              <Link className={getButtonClasses("outline", "gap-2")} href="/login">
                <LogIn className="h-4 w-4" />
                Client Login
              </Link>
              <Link className={getButtonClasses("primary", "gap-2")} href="/contact">
                <PhoneCall className="h-4 w-4" />
                Free Consultation
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            className={getButtonClasses("primary", "gap-1 px-3 py-2 text-xs")}
            href={isAuthenticated && dashboardRoute ? dashboardRoute : "/contact"}
          >
            {isAuthenticated ? (
              <>
                <LayoutDashboard className="h-3.5 w-3.5" />
                Dashboard
              </>
            ) : (
              <>
                <PhoneCall className="h-3.5 w-3.5" />
                Consult
              </>
            )}
          </Link>
          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex rounded-xl border border-border p-2 text-zinc-300 transition hover:border-white/30 hover:text-white"
            onClick={() => setMobileOpen((current) => !current)}
            type="button"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "border-t border-border/80 bg-black/95 transition-all duration-300 md:hidden",
          mobileOpen ? "max-h-[72vh] overflow-y-auto opacity-100" : "max-h-0 overflow-hidden opacity-0"
        )}
      >
        <nav className="mx-auto grid max-w-7xl gap-1 px-4 py-3">
          {visibleNavLinks.map((item) => {
            const active = isNavActive(pathname, item.href);

            return (
              <Link
                className={cn(
                  "inline-flex items-center justify-between whitespace-nowrap rounded-xl border px-3 py-2 text-sm transition",
                  active
                    ? "border-white/25 bg-white text-black"
                    : "border-transparent text-zinc-300 hover:border-border hover:bg-surface hover:text-white"
                )}
                href={item.href}
                key={item.href}
              >
                <span>{item.label}</span>
                <ArrowUpRight className={cn("h-3.5 w-3.5", active ? "opacity-90" : "opacity-50")} />
              </Link>
            );
          })}
        </nav>

        <div className="mx-auto grid max-w-7xl gap-2 px-4 pb-4">
          {isAuthenticated && dashboardRoute ? (
            <>
              <Link className={getButtonClasses("outline", "w-full justify-center gap-2")} href={dashboardRoute}>
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
              <Link className={getButtonClasses("primary", "w-full justify-center gap-2")} href="/submit-case">
                <FilePlus2 className="h-4 w-4" />
                Submit Case
              </Link>
            </>
          ) : (
            <>
              <Link className={getButtonClasses("outline", "w-full justify-center gap-2")} href="/login">
                <LogIn className="h-4 w-4" />
                Client Login
              </Link>
              <Link className={getButtonClasses("primary", "w-full justify-center gap-2")} href="/contact">
                <PhoneCall className="h-4 w-4" />
                Free Consultation
              </Link>
            </>
          )}
          <p className="text-center text-xs text-zinc-500">{CONTACT_INFO.serviceHours}</p>
        </div>
      </div>
    </header>
  );
};
