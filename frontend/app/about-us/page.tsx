import { PublicPageShell } from "@/components/public/PublicPageShell";
import { PublicCtaBand } from "@/components/public/PublicCtaBand";
import { ABOUT_PAGE_POINTS, ABOUT_SUMMARY } from "@/lib/publicSiteContent";

export default function AboutUsPage() {
  return (
    <PublicPageShell
      subtitle="Established with a vision to deliver excellence in legal services, J and A associates blends legal expertise with a client-centric approach."
      title="About Us"
    >
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <article className="rounded-[2rem] border border-border bg-surface p-7">
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Welcome to J and A associates</p>
          <div className="mt-5 space-y-4">
            {ABOUT_SUMMARY.map((paragraph) => (
              <p className="text-sm leading-8 text-zinc-400" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <p className="text-sm leading-8 text-zinc-400">
              Whether you are an individual, a small business, or a large corporation, our
              commitment remains unwavering: to provide effective, ethical, and efficient legal representation.
            </p>
          </div>
        </article>

        <article className="rounded-[2rem] border border-border bg-surface p-7">
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">What Sets Us Apart</p>
          <ul className="mt-5 space-y-3 text-sm text-zinc-300">
            {ABOUT_PAGE_POINTS.map((point) => (
              <li className="rounded-2xl border border-border bg-black/30 px-4 py-3" key={point}>
                {point}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="mt-12">
        <PublicCtaBand
          description="At J and A associates, we work as legal partners in your success with integrity, precision, and responsive counsel."
          title="Choose a legal ally invested in your success"
        />
      </section>
    </PublicPageShell>
  );
}
