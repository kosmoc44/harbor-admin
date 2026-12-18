export function TableSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <div className="grid gap-4" aria-hidden>
      <div className="h-9 w-full max-w-xs animate-pulse rounded-md bg-muted" />
      <div className="overflow-hidden rounded-lg border">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex h-14 items-center gap-4 border-b px-3 last:border-0">
            <div className="h-4 w-1/4 animate-pulse rounded bg-muted" />
            <div className="h-4 w-1/5 animate-pulse rounded bg-muted" />
            <div className="ml-auto h-4 w-16 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}
