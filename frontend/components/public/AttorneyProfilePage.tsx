import { notFound } from "next/navigation";
import { PublicPageShell } from "@/components/public/PublicPageShell";
import { ATTORNEY_PROFILES, type AttorneyProfile } from "@/lib/publicSiteContent";

const findAttorney = (slug: AttorneyProfile["slug"]) =>
  ATTORNEY_PROFILES.find((attorney) => attorney.slug === slug);

export const AttorneyProfilePage = ({ slug }: { slug: AttorneyProfile["slug"] }) => {
  const attorney = findAttorney(slug);

  if (!attorney) {
    notFound();
  }

  return (
    <PublicPageShell
      subtitle="Attorney profile and legal practice strengths at J and A Associates."
      title={attorney.name}
    >
      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <article className="rounded-[2rem] border border-border bg-surface p-7">
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Attorney Profile</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">{attorney.name}</h2>
          <p className="mt-2 text-sm uppercase tracking-[0.16em] text-zinc-500">{attorney.designation}</p>
          <div className="mt-6 space-y-3 text-sm text-zinc-300">
            <p>
              <span className="block text-zinc-500">Email</span>
              {attorney.email}
            </p>
            {attorney.phone ? (
              <p>
                <span className="block text-zinc-500">Phone</span>
                {attorney.phone}
              </p>
            ) : null}
            {attorney.specialization ? (
              <p>
                <span className="block text-zinc-500">Specialization</span>
                {attorney.specialization}
              </p>
            ) : null}
            {attorney.education ? (
              <p>
                <span className="block text-zinc-500">Education & Training</span>
                {attorney.education}
              </p>
            ) : null}
          </div>
        </article>
        <article className="rounded-[2rem] border border-border bg-surface p-7">
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Practice Areas</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {attorney.practiceAreas.map((area) => (
              <span
                className="rounded-full border border-border bg-black/40 px-3 py-1 text-xs text-zinc-300"
                key={area}
              >
                {area}
              </span>
            ))}
          </div>

          {attorney.metrics?.length ? (
            <div className="mt-8 grid gap-3">
              {attorney.metrics.map((metric) => (
                <div className="rounded-2xl border border-border bg-black/40 p-4" key={metric.label}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-300">{metric.label}</span>
                    <span className="font-semibold text-white">{metric.value}</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-zinc-800">
                    <div
                      className="h-2 rounded-full bg-white"
                      style={{ width: metric.value }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </article>
      </section>
    </PublicPageShell>
  );
};
