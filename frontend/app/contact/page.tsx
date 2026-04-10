import { PublicPageShell } from "@/components/public/PublicPageShell";
import { CONTACT_INFO } from "@/lib/publicSiteContent";

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61555374613166" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/101493527/" },
  { label: "YouTube", href: "https://www.youtube.com/@JandAassociates" },
  { label: "Instagram", href: "https://www.instagram.com/j_and_a_associates/" },
  { label: "WhatsApp", href: "https://wa.me/917489992968" }
];

export default function ContactPage() {
  return (
    <PublicPageShell
      subtitle="Get in touch with J and A Associates for legal consultation and representation support."
      title="Contact"
    >
      <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <article className="rounded-[2rem] border border-border bg-surface p-7">
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Head Office</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">Get In Touch</h2>
          <div className="mt-6 space-y-4 text-sm text-zinc-300">
            <p>
              <span className="block text-zinc-500">Office Phone</span>
              {CONTACT_INFO.phone}
            </p>
            <p>
              <span className="block text-zinc-500">Mail Us</span>
              {CONTACT_INFO.email}
              <br />
              {CONTACT_INFO.alternateEmail}
            </p>
            <p>
              <span className="block text-zinc-500">Address</span>
              {CONTACT_INFO.address}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {socialLinks.map((link) => (
              <a
                className="rounded-full border border-border px-3 py-1 text-xs text-zinc-300 transition hover:border-white/30 hover:text-white"
                href={link.href}
                key={link.href}
                rel="noreferrer"
                target="_blank"
              >
                {link.label}
              </a>
            ))}
          </div>
        </article>

        <article className="rounded-[2rem] border border-border bg-surface p-7">
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Free Consultation</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">Tell us about your legal requirement</h3>
          <div className="mt-6 grid gap-3">
            {["Full Name", "Email Address", "Phone Number", "Practice Area", "Message"].map((field) => (
              <div
                className="rounded-2xl border border-border bg-black/40 px-4 py-3 text-sm text-zinc-400"
                key={field}
              >
                {field}
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-zinc-500">
            For fastest response, call us directly at {CONTACT_INFO.phone}.
          </p>
        </article>
      </section>
    </PublicPageShell>
  );
}
