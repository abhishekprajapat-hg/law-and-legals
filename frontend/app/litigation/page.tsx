import { PublicPageShell } from "@/components/public/PublicPageShell";
import { PublicCtaBand } from "@/components/public/PublicCtaBand";
import { PublicStatGrid } from "@/components/public/PublicStatGrid";
import { FIRM_STATS, LITIGATION_OVERVIEW, LITIGATION_SECTIONS } from "@/lib/publicSiteContent";

export default function LitigationPage() {
  return (
    <PublicPageShell
      subtitle={LITIGATION_OVERVIEW}
      title="Litigation"
    >
      <section className="grid gap-5 lg:grid-cols-2">
        {LITIGATION_SECTIONS.map((section) => (
          <article className="rounded-3xl border border-border bg-surface p-7" key={section.title}>
            <p className="text-2xl font-semibold text-white">{section.title}</p>
            <p className="mt-4 text-sm leading-8 text-zinc-400">{section.summary}</p>
            <ul className="mt-5 grid gap-2 text-sm text-zinc-300">
              {section.points.map((point) => (
                <li className="rounded-xl border border-border bg-black/30 px-3 py-2" key={point}>
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="mt-12">
        <PublicStatGrid items={FIRM_STATS} />
      </section>

      <section className="mt-12">
        <PublicCtaBand
          description="We represent clients across criminal, matrimonial, corporate, and civil litigation with strategic preparation and procedural clarity."
          title="We make the law work for you"
        />
      </section>
    </PublicPageShell>
  );
}
