import { PublicPageShell } from "@/components/public/PublicPageShell";
import { FAQ_ITEMS } from "@/lib/publicSiteContent";

export default function FaqPage() {
  return (
    <PublicPageShell
      subtitle="Common questions from clients around services, timelines, consultation, legal fees, and case updates."
      title="FAQ"
    >
      <section className="grid gap-4">
        {FAQ_ITEMS.map((item, index) => (
          <article className="rounded-3xl border border-border bg-surface p-6" key={item.question}>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Q. {index + 1}</p>
            <h2 className="mt-2 text-xl font-semibold text-white">{item.question}</h2>
            <p className="mt-3 text-sm leading-8 text-zinc-400">{item.answer}</p>
          </article>
        ))}
      </section>
    </PublicPageShell>
  );
}
