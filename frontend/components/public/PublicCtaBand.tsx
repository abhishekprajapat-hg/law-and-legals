import Link from "next/link";
import { getButtonClasses } from "@/components/ui/Button";

interface PublicCtaBandProps {
  title: string;
  description: string;
}

export const PublicCtaBand = ({ title, description }: PublicCtaBandProps) => {
  return (
    <section className="rounded-[2rem] border border-border bg-surface p-6 sm:p-8 md:p-10">
      <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Connect Us</p>
      <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl md:text-4xl">{title}</h2>
      <p className="mt-4 max-w-4xl text-sm leading-7 text-zinc-400">{description}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link className={getButtonClasses("primary")} href="/contact">
          Free Consultation
        </Link>
        <Link className={getButtonClasses("outline")} href="/our-expertise">
          Explore Services
        </Link>
      </div>
    </section>
  );
};
