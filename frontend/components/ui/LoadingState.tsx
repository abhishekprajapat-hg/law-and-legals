export const LoadingState = ({ label = "Loading secure workspace..." }: { label?: string }) => (
  <div className="flex min-h-[40vh] items-center justify-center">
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="h-12 w-12 animate-spin rounded-full border border-zinc-800 border-t-white" />
      <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">{label}</p>
    </div>
  </div>
);
