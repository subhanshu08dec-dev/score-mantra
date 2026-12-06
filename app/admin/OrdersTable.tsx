export function OrdersTable({ rows }: { rows: Record<string, unknown>[] }) {
  if (rows.length === 0) return <p className="mt-4 text-sm text-muted">No orders yet.</p>;
  const badge: Record<string, string> = {
    paid: "bg-green-500/15 text-green-300",
    created: "bg-yellow-500/15 text-yellow-200",
    failed: "bg-red-500/15 text-red-300",
  };
  return (
    <div className="mt-4 overflow-x-auto rounded-card border border-line">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-faint">
          <tr>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Student</th>
            <th className="px-4 py-3">Books</th>
            <th className="px-4 py-3">Amount</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((o) => (
            <tr key={String(o.id)}>
              <td className="whitespace-nowrap px-4 py-3 text-muted">
                {new Date(String(o.created_at)).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
              </td>
              <td className="px-4 py-3">
                <p className="font-medium">{String(o.name ?? "")}</p>
                <p className="text-xs text-faint">{String(o.email ?? "")}</p>
              </td>
              <td className="px-4 py-3 text-muted">{((o.book_slugs as string[]) ?? []).join(", ")}</td>
              <td className="px-4 py-3 font-semibold">
                {Number(o.amount) === 0 && o.status === "paid" ? (
                  <span className="rounded-md bg-white/[0.08] px-2 py-0.5 text-xs font-semibold text-muted">Free · team code</span>
                ) : (
                  <>₹{String(o.amount)}</>
                )}
              </td>
              <td className="px-4 py-3">
                <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${badge[String(o.status)] ?? ""}`}>
                  {String(o.status)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
