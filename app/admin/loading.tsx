// Shown instantly while an admin page loads, so taps feel immediate.
export default function AdminLoading() {
  return (
    <div className="animate-pulse space-y-4" aria-label="Loading">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="h-24 rounded-card border border-line bg-white/[0.03]" />
        ))}
      </div>
      <div className="h-64 rounded-card border border-line bg-white/[0.03]" />
    </div>
  );
}
