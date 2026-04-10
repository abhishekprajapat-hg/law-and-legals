import { PublicPageShell } from "@/components/public/PublicPageShell";
import { PublicCtaBand } from "@/components/public/PublicCtaBand";
import { EXPERTISE_OVERVIEW, HOME_SERVICE_PILLS } from "@/lib/publicSiteContent";

export default function OurExpertisePage() {
  return (
    <PublicPageShell
      breadcrumb="Practice Areas"
      subtitle="Explore our litigation and non-litigation services designed to resolve disputes and reduce legal risk proactively."
      title="Our Expertise"
    >
      <section className="grid gap-4 md:grid-cols-3">
        {HOME_SERVICE_PILLS.map((item) => (
          <article className="rounded-3xl border border-border bg-surface p-6" key={item}>
            <p className="text-xl font-semibold text-white">{item}</p>
            <p className="mt-3 text-sm leading-7 text-zinc-400">
              End-to-end support handled by experienced legal professionals with a practical,
              execution-focused approach.
            </p>
          </article>
        ))}
      </section>

      <section className="mt-12 grid gap-5 md:grid-cols-2">
        {EXPERTISE_OVERVIEW.map((item) => (
          <article className="rounded-3xl border border-border bg-surface p-7" key={item.title}>
            <p className="text-2xl font-semibold text-white">{item.title}</p>
            <p className="mt-4 text-sm leading-8 text-zinc-400">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="mt-12">
        <PublicCtaBand
          description="Whether you need courtroom representation or document-heavy advisory work, our team aligns legal strategy with your practical outcome."
          title="Schedule your free consultation with J and A associates"
        />
      </section>
    </PublicPageShell>
  );
}
