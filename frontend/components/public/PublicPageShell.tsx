import type { ReactNode } from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/public/PublicHeader";
import { PublicFooter } from "@/components/public/PublicFooter";

interface PublicPageShellProps {
  title: string;
  breadcrumb?: string;
  subtitle?: string;
  children: ReactNode;
}

export const PublicPageShell = ({
  title,
  breadcrumb,
  subtitle,
  children
}: PublicPageShellProps) => {
  return (
    <main className="min-h-screen bg-black text-white">
      <PublicHeader />
      <section className="border-b border-border bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.1),transparent_35%)]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-12 md:px-8 md:py-14">
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">{breadcrumb || title}</p>
          <h1 className="mt-4 font-[family:var(--font-display)] text-4xl leading-none sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {subtitle ? <p className="mt-4 max-w-4xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">{subtitle}</p> : null}
          <p className="mt-5 text-sm text-zinc-500">
            <Link className="text-zinc-300 transition hover:text-white" href="/">
              J and A Associates
            </Link>{" "}
            {" > "} {title}
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 md:px-8 md:py-12">{children}</section>
      <PublicFooter />
    </main>
  );
};
