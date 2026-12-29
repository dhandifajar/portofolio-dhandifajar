export function AdminSkeleton() {
  return (
    <div className="min-h-screen bg-[var(--bg-canvas)]">
      <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <div className="h-5 w-40 animate-pulse rounded-md bg-[var(--bg-subtle)]" />
          <div className="flex gap-2">
            <div className="h-8 w-20 animate-pulse rounded-full bg-[var(--bg-subtle)]" />
            <div className="h-8 w-20 animate-pulse rounded-full bg-[var(--bg-subtle)]" />
            <div className="h-8 w-20 animate-pulse rounded-full bg-[var(--bg-subtle)]" />
          </div>
        </div>
      </div>

      <main className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-8 sm:px-8">
        <div className="h-8 w-56 animate-pulse rounded-lg bg-[var(--bg-subtle)]" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
            />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]" />
      </main>
    </div>
  );
}
