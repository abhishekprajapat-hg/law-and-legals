import { PublicPageShell } from "@/components/public/PublicPageShell";
import { PRIVACY_PARAGRAPHS } from "@/lib/publicSiteContent";

export default function PrivacyPolicyPage() {
  return (
    <PublicPageShell
      subtitle="Our privacy policy explains how data may be collected, retained, and processed through this website."
      title="Privacy Policy"
    >
      <section className="space-y-4">
        {PRIVACY_PARAGRAPHS.map((paragraph, index) => (
          <article className="rounded-3xl border border-border bg-surface p-6" key={`${index}-${paragraph.slice(0, 30)}`}>
            <p className="text-sm leading-8 text-zinc-300">{paragraph}</p>
          </article>
        ))}
      </section>
    </PublicPageShell>
  );
}
