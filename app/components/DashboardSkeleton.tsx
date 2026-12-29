export function DashboardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse space-y-6"
    >
      {/* Skeleton Kartu Keuangan */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="h-4 w-28 rounded bg-slate-200" />

            <div className="mt-4 h-8 w-44 rounded bg-slate-200" />

            <div className="mt-3 h-3 w-24 rounded bg-slate-100" />
          </div>
        ))}
      </div>

      {/* Skeleton Form dan Tabel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">

        <div className="rounded-xl bg-white p-5 lg:col-span-4">
          <div className="mb-6 h-5 w-40 rounded bg-slate-200" />

          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="mb-4 h-11 rounded-lg bg-slate-100"
            />
          ))}
        </div>

        <div className="rounded-xl bg-white p-5 lg:col-span-8">
          <div className="mb-6 h-5 w-40 rounded bg-slate-200" />

          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="mb-4 h-10 rounded-lg bg-slate-100"
            />
          ))}
        </div>

      </div>
    </div>
  );
}