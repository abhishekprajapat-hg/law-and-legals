import Link from "next/link";
import { CONTACT_INFO, FIRM_NAME, LEGAL_LINKS, PUBLIC_NAV_LINKS } from "@/lib/publicSiteContent";

export const PublicFooter = () => {
  return (
    <footer className="border-t border-border bg-black">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-5 md:grid-cols-3 md:px-8 md:py-12">
        <div>
          <h3 className="font-[family:var(--font-display)] text-2xl text-white sm:text-3xl">{FIRM_NAME}</h3>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            J and A associates is a reputable legal firm dedicated to providing expert counsel and
            strategic legal solutions with confidence, ethics, and precision.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">Quick Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-300">
            <li>{CONTACT_INFO.address}</li>
            <li>{CONTACT_INFO.phone}</li>
            <li>{CONTACT_INFO.email}</li>
            <li>{CONTACT_INFO.alternateEmail}</li>
            <li>{CONTACT_INFO.serviceHours}</li>
          </ul>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-1">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
              Important Links
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {PUBLIC_NAV_LINKS.map((link) => (
                <Link className="text-zinc-300 transition hover:text-white" href={link.href} key={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">Legal</p>
            <div className="mt-4 grid gap-2 text-sm">
              {LEGAL_LINKS.map((link) => (
                <Link className="text-zinc-300 transition hover:text-white" href={link.href} key={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border px-4 py-4 text-center text-xs text-zinc-500 sm:px-5 md:px-8">
        Copyright © 2025 J & A Associates. All Rights Reserved
      </div>
    </footer>
  );
};
