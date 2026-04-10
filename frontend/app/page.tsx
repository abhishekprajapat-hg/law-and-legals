import Link from "next/link";
import { Scale, FileText, Stamp, ArrowRight } from "lucide-react";
import { getButtonClasses } from "@/components/ui/Button";
import { PublicHeader } from "@/components/public/PublicHeader";
import { PublicFooter } from "@/components/public/PublicFooter";
import { PublicStatGrid } from "@/components/public/PublicStatGrid";
import { PublicCtaBand } from "@/components/public/PublicCtaBand";
import {
  ABOUT_SUMMARY,
  ATTORNEY_LINKS,
  CLIENT_TESTIMONIALS,
  EXPERTISE_OVERVIEW,
  FIRM_STATS,
  HOME_HERO,
  HOME_SERVICE_PILLS,
  PRACTICE_AREAS
} from "@/lib/publicSiteContent";

const iconMap = [Scale, FileText, Stamp];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <PublicHeader />
      <section className="hero-grid relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_34%)]" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-5 sm:py-12 md:px-8 lg:gap-12 lg:py-20">
          <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">{HOME_HERO.eyebrow}</p>
          <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr]">
            <div>
              <h1 className="font-[family:var(--font-display)] text-4xl leading-none sm:text-5xl md:text-6xl lg:text-8xl">
                {HOME_HERO.title}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-400 md:text-lg">
                {HOME_HERO.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link className={getButtonClasses("primary", "gap-2")} href="/contact">
                  Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link className={getButtonClasses("outline")} href="/our-expertise">
                  Our Expertise
                </Link>
              </div>
            </div>
            <div className="grid gap-4">
              {HOME_SERVICE_PILLS.map((item, index) => {
                const Icon = iconMap[index] || Scale;

                return (
                  <div
                    className="rounded-3xl border border-border bg-surface/80 p-6 shadow-soft"
                    key={item}
                  >
                    <Icon className="h-8 w-8 text-zinc-200" />
                    <p className="mt-4 text-lg font-semibold text-white">{item}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-12 md:px-8 md:py-14">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">About Us</p>
            <h2 className="mt-4 text-4xl font-semibold text-white md:text-5xl">
              Welcome to J and A associates
            </h2>
            <div className="mt-6 space-y-4">
              {ABOUT_SUMMARY.map((paragraph) => (
                <p className="text-sm leading-8 text-zinc-400" key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-border bg-surface p-8">
            <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Our Expertise</p>
            <div className="mt-6 grid gap-4">
              {EXPERTISE_OVERVIEW.map((item) => (
                <div className="rounded-2xl border border-border bg-black/40 p-5" key={item.title}>
                  <p className="text-lg font-semibold text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-zinc-400">{item.description}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs uppercase tracking-[0.28em] text-zinc-500">Practice Areas</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {PRACTICE_AREAS.map((item) => (
                <span
                  className="rounded-full border border-border px-3 py-1 text-xs text-zinc-300"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 md:px-8">
        <p className="mb-5 text-xs uppercase tracking-[0.28em] text-zinc-500">Meet Our Attorney</p>
        <div className="grid gap-4 md:grid-cols-3">
          {ATTORNEY_LINKS.map((attorney) => (
            <Link
              className="rounded-3xl border border-border bg-surface/70 p-6 transition hover:border-white/30 hover:bg-surfaceMuted"
              href={attorney.href}
              key={attorney.href}
            >
              <p className="text-lg font-semibold text-white">{attorney.label}</p>
              <p className="mt-2 text-sm text-zinc-500">View profile</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-12 md:px-8 md:py-14">
        <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">What Our Clients Say</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {CLIENT_TESTIMONIALS.map((item) => (
            <article className="rounded-3xl border border-border bg-surface/70 p-6" key={item.client}>
              <p className="text-lg font-semibold text-white">{item.client}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-zinc-500">{item.category}</p>
              <p className="mt-4 text-sm leading-7 text-zinc-400">{item.review}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-5 md:px-8">
        <PublicStatGrid items={FIRM_STATS} />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-12 md:px-8 md:py-14">
        <PublicCtaBand
          description="Championing justice and empowering clients with strategic legal solutions in every practice area."
          title="Need legal guidance from experienced advocates in Indore?"
        />
      </section>

      <PublicFooter />
    </main>
  );
}
