interface HeaderProps {
  currentDateLabel: string;
}

export function Header({ currentDateLabel }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-[#1E293B] shrink-0"
            aria-hidden="true"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.75}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 12h5m-5 0a1.5 1.5 0 0 1 0-3h5v3h-5Z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-[#1E293B] leading-tight">
              Catatan Keuangan
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Aplikasi Manajemen Keuangan Praktikum
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <span className="text-slate-600 font-medium">{currentDateLabel}</span>
          <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
            Status: Ujian Praktikum
          </span>
        </div>
      </div>
    </header>
  );
}
