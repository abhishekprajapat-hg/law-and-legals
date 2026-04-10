import type { ReactNode } from "react";
import type { Route } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/Card";

interface AuthFrameProps {
  title: string;
  eyebrow: string;
  description: string;
  alternateHref?: Route;
  alternateLabel?: string;
  alternateText?: string;
  children: ReactNode;
}

export const AuthFrame = ({
  title,
  eyebrow,
  description,
  alternateHref,
  alternateLabel,
  alternateText,
  children
}: AuthFrameProps) => {
  return (
    <div className="grid min-h-screen bg-black lg:grid-cols-[1.15fr_0.85fr]">
      <section className="hero-grid relative overflow-hidden border-b border-border px-4 py-12 sm:px-6 sm:py-14 lg:border-b-0 lg:border-r lg:px-16 lg:py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_32%)]" />
        <div className="relative mx-auto flex h-full max-w-3xl flex-col justify-between">
          <div className="space-y-6 sm:space-y-8">
            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">{eyebrow}</p>
            <div className="space-y-5 sm:space-y-6">
              <h1 className="font-[family:var(--font-display)] text-4xl leading-none text-white sm:text-5xl md:text-7xl">
                Precision-built legal intake for modern advocate firms.
              </h1>
              <p className="max-w-xl text-base leading-8 text-zinc-400 md:text-lg">
                CounselFlow keeps clients, advocates, and administrators aligned from the first
                lead to final closure with a restrained black-and-white operating experience.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["Round-robin assignment", "Automatically routes new matters based on category and live availability."],
              ["Realtime conversations", "Socket-powered case chat keeps every legal discussion in context."],
              ["Operational clarity", "Dashboards surface active leads, advocate capacity, and status distribution."]
            ].map(([heading, copy]) => (
              <Card key={heading} className="bg-black/40">
                <p className="text-sm font-semibold text-white">{heading}</p>
                <p className="mt-3 text-sm leading-6 text-zinc-500">{copy}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="flex items-center justify-center px-4 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-16">
        <Card className="w-full max-w-xl p-5 sm:p-7 lg:p-10">
          <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">{eyebrow}</p>
          <h2 className="mt-5 text-2xl font-semibold text-white sm:text-3xl">{title}</h2>
          <p className="mt-3 text-sm leading-7 text-zinc-400">{description}</p>
          <div className="mt-8">{children}</div>
          {alternateHref && alternateLabel && alternateText ? (
            <p className="mt-6 text-sm text-zinc-500">
              {alternateText}{" "}
              <Link
                className="text-white underline decoration-zinc-700 underline-offset-4"
                href={alternateHref}
              >
                {alternateLabel}
              </Link>
            </p>
          ) : null}
        </Card>
      </section>
    </div>
  );
};
