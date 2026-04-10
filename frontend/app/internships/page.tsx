import { PublicPageShell } from "@/components/public/PublicPageShell";
import { PublicCtaBand } from "@/components/public/PublicCtaBand";
import { INTERN_FORM_FIELDS } from "@/lib/publicSiteContent";

export default function InternshipsPage() {
  return (
    <PublicPageShell
      subtitle="Apply for internship and training opportunities across litigation, non-litigation, and legal support practice tracks."
      title="Internships"
    >
      <section className="rounded-[2rem] border border-border bg-surface p-7">
        <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Internship / Career</p>
        <h2 className="mt-4 text-3xl font-semibold text-white">Application Form Fields</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {INTERN_FORM_FIELDS.map((field) => (
            <div className="rounded-2xl border border-border bg-black/40 px-4 py-3 text-sm text-zinc-300" key={field}>
              {field}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <PublicCtaBand
          description="Share your profile and area of interest. Our team will review your application and contact you for the next steps."
          title="Start your legal career journey with J and A associates"
        />
      </section>
    </PublicPageShell>
  );
}
