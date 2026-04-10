import { PublicPageShell } from "@/components/public/PublicPageShell";
import { PublicCtaBand } from "@/components/public/PublicCtaBand";
import { PublicStatGrid } from "@/components/public/PublicStatGrid";
import { FIRM_STATS, NON_LITIGATION_GROUPS, NON_LITIGATION_OVERVIEW } from "@/lib/publicSiteContent";

export default function NonLitigationPage() {
  return (
    <PublicPageShell
      subtitle={NON_LITIGATION_OVERVIEW}
      title="Non-Litigation"
    >
      <section className="grid gap-5 lg:grid-cols-3">
        {NON_LITIGATION_GROUPS.map((group) => (
          <article className="rounded-3xl border border-border bg-surface p-7" key={group.title}>
            <p className="text-xl font-semibold text-white">{group.title}</p>
            <ul className="mt-5 space-y-2 text-sm text-zinc-300">
              {group.points.map((point) => (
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
          description="From drafting and compliance to registration and notices, we streamline legal workflows so your business stays protected and operational."
          title="Build stronger legal foundations without going to court"
        />
      </section>
    </PublicPageShell>
  );
}
