import { PublicPageShell } from "@/components/public/PublicPageShell";
import { PublicCtaBand } from "@/components/public/PublicCtaBand";
import { PublicStatGrid } from "@/components/public/PublicStatGrid";
import { CLIENT_TESTIMONIALS, FIRM_STATS } from "@/lib/publicSiteContent";

const WHY_CHOOSE_US_POINTS = [
  "Seasoned attorneys across diverse legal practice areas",
  "Clear communication and predictable client guidance",
  "Strong track record across complex legal disputes",
  "Personalized and strategic legal planning in each case"
];

export default function OurClientsPage() {
  return (
    <PublicPageShell
      subtitle="Read what our clients say about working with J and A associates and the outcomes delivered across business and personal legal matters."
      title="Our Clients"
    >
      <section className="grid gap-4 md:grid-cols-2">
        {CLIENT_TESTIMONIALS.map((item) => (
          <article className="rounded-3xl border border-border bg-surface p-6" key={item.client}>
            <p className="text-xl font-semibold text-white">{item.client}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-zinc-500">{item.category}</p>
            <p className="mt-4 text-sm leading-7 text-zinc-400">{item.review}</p>
          </article>
        ))}
      </section>

      <section className="mt-12">
        <PublicStatGrid items={FIRM_STATS} />
      </section>

      <section className="mt-12 rounded-[2rem] border border-border bg-surface p-7">
        <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Why Choose Us</p>
        <ul className="mt-5 grid gap-3 text-sm text-zinc-300 md:grid-cols-2">
          {WHY_CHOOSE_US_POINTS.map((point) => (
            <li className="rounded-2xl border border-border bg-black/30 px-4 py-3" key={point}>
              {point}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <PublicCtaBand
          description="Our team focuses on strategy, communication, and measurable legal outcomes tailored to your matter."
          title="Work with a legal team trusted by clients across sectors"
        />
      </section>
    </PublicPageShell>
  );
}
