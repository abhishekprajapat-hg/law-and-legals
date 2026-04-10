import { PublicPageShell } from "@/components/public/PublicPageShell";

const galleryItems = Array.from({ length: 12 }, (_, index) => index + 1);

export default function GalleryPage() {
  return (
    <PublicPageShell
      subtitle="A visual glimpse into our professional journey, legal events, and courtroom advocacy milestones."
      title="Gallery"
    >
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {galleryItems.map((item) => (
          <div
            className="aspect-[4/3] rounded-3xl border border-border bg-[linear-gradient(145deg,#111,#060606)] p-4"
            key={item}
          >
            <div className="flex h-full items-end rounded-2xl border border-border bg-black/40 p-3">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Gallery Item {item}</p>
            </div>
          </div>
        ))}
      </section>
    </PublicPageShell>
  );
}
