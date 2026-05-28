export function ProductSkeleton() {
  return (
    <div className="flex flex-col rounded-xl border border-(--border) overflow-hidden animate-pulse">
      <div className="aspect-square bg-(--code-bg)" />
      <div className="flex flex-col gap-3 p-4">
        <div className="flex justify-between gap-2">
          <div className="h-4 w-3/4 rounded bg-(--code-bg)" />
          <div className="h-4 w-12 rounded-full bg-(--code-bg)" />
        </div>
        <div className="h-3 w-full rounded bg-(--code-bg)" />
        <div className="h-3 w-2/3 rounded bg-(--code-bg)" />
        <div className="h-6 w-1/3 rounded bg-(--code-bg)" />
        <div className="h-9 w-full rounded-lg bg-(--code-bg)" />
      </div>
    </div>
  );
}
