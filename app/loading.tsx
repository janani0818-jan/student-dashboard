// app/loading.tsx
export default function Loading() {
  return (
    <div className="flex h-screen bg-bg-base overflow-hidden">
      {/* Sidebar skeleton */}
      <aside className="hidden md:flex flex-col w-60 border-r border-border-subtle p-4 gap-3 shrink-0">
        <div className="skeleton h-8 w-32 rounded-lg mb-4" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton h-10 w-full rounded-xl" />
        ))}
        <div className="mt-auto">
          <div className="skeleton h-12 w-full rounded-xl" />
        </div>
      </aside>

      {/* Main content skeleton */}
      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        {/* Hero tile */}
        <div className="skeleton rounded-2xl h-48 w-full mb-6" />

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton rounded-2xl h-44" />
          ))}
          {/* Activity tile */}
          <div className="skeleton rounded-2xl h-44 md:col-span-2" />
        </div>
      </main>
    </div>
  );
}
