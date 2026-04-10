import { PublicPageShell } from "@/components/public/PublicPageShell";
import { TERMS_PARAGRAPHS } from "@/lib/publicSiteContent";

export default function TermsAndConditionsPage() {
  return (
    <PublicPageShell
      subtitle="These Terms of Use govern website access and service usage connected with J and A Associates."
      title="Terms and Conditions"
    >
      <section className="space-y-4">
        {TERMS_PARAGRAPHS.map((paragraph, index) => (
          <article className="rounded-3xl border border-border bg-surface p-6" key={`${index}-${paragraph.slice(0, 28)}`}>
            <p className="text-sm leading-8 text-zinc-300">{paragraph}</p>
          </article>
        ))}
      </section>
    </PublicPageShell>
  );
}
