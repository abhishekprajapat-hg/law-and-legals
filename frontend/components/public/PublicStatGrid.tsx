interface PublicStatGridProps {
  items: Array<{ label: string; value: string }>;
}

export const PublicStatGrid = ({ items }: PublicStatGridProps) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div
          className="rounded-3xl border border-border bg-surface/70 px-5 py-6 text-center"
          key={`${item.label}-${item.value}`}
        >
          <p className="text-3xl font-semibold text-white sm:text-4xl">{item.value}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-zinc-500">{item.label}</p>
        </div>
      ))}
    </div>
  );
};
