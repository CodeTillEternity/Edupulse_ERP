export interface TableSkeletonProps {
  rows?: number;
  columns?: number;
  className?: string;
}

/**
 * Accessible animated placeholder grid for ERP data tables while fetching.
 */
export function TableSkeleton({
  rows = 5,
  columns = 4,
  className = '',
}: TableSkeletonProps): JSX.Element {
  return (
    <div
      role="status"
      aria-label="Loading table rows"
      className={`w-full overflow-hidden rounded-lg border border-slate-200 bg-white ${className}`}
    >
      <div className="divide-y divide-slate-100">
        {Array.from({ length: rows }).map((_, rowIdx) => (
          <div
            key={rowIdx}
            className="grid gap-4 px-4 py-3"
            style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: columns }).map((__, colIdx) => (
              <div
                key={colIdx}
                className="h-4 animate-pulse rounded bg-slate-200/80"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TableSkeleton;
