import { PublicPageShell } from "@/components/public/PublicPageShell";
import { DISCLAIMER_PARAGRAPHS } from "@/lib/publicSiteContent";

export default function DisclaimerPage() {
  return (
    <PublicPageShell
      subtitle="Please read this disclaimer carefully before relying on any material available on this website."
      title="Disclaimer"
    >
      <section className="space-y-4">
        {DISCLAIMER_PARAGRAPHS.map((paragraph, index) => (
          <article className="rounded-3xl border border-border bg-surface p-6" key={`${index}-${paragraph.slice(0, 30)}`}>
            <p className="text-sm leading-8 text-zinc-300">{paragraph}</p>
          </article>
        ))}
      </section>
    </PublicPageShell>
  );
}
