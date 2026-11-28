// Instant feedback while a page loads.
export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" aria-label="Loading">
      <span className="h-9 w-9 animate-spin rounded-full border-2 border-white/15 border-t-brand" />
    </div>
  );
}
