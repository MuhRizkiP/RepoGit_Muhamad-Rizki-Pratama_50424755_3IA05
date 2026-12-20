import { formatRupiah } from "../utils/format";

interface KpiCardsProps {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  periodLabel: string;
}

export function KpiCards({
  totalIncome,
  totalExpense,
  balance,
  periodLabel,
}: KpiCardsProps) {
  return (
    <section aria-label="Ringkasan Keuangan" className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
      {/* Total Pemasukan */}
      <article className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#1E293B]">
          <svg
            className="w-4 h-4 text-[#16A34A] shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 17l6-6 4 4 8-8m0 0h-5m5 0v5"
            />
          </svg>
          <h2>Total Pemasukan</h2>
        </div>
        <p className="mt-2.5 text-2xl sm:text-[26px] font-bold text-[#16A34A] tabular-nums tracking-tight">
          {formatRupiah(totalIncome)}
        </p>
        <p className="mt-2 text-xs text-slate-500 tabular-nums">
          + {formatRupiah(totalIncome)} {periodLabel}
        </p>
      </article>

      {/* Total Pengeluaran */}
      <article className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#1E293B]">
          <svg
            className="w-4 h-4 text-[#DC2626] shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 7l6 6 4-4 8 8m0 0h-5m5 0v-5"
            />
          </svg>
          <h2>Total Pengeluaran</h2>
        </div>
        <p className="mt-2.5 text-2xl sm:text-[26px] font-bold text-[#DC2626] tabular-nums tracking-tight">
          {formatRupiah(totalExpense)}
        </p>
        <p className="mt-2 text-xs text-slate-500 tabular-nums">
          - {formatRupiah(totalExpense)} {periodLabel}
        </p>
      </article>

      {/* Saldo Akhir */}
      <article className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#1E293B]">
          <svg
            className="w-4 h-4 text-slate-600 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.75}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 10h18"
            />
          </svg>
          <h2>Saldo Akhir</h2>
        </div>
        <p
          className={`mt-2.5 text-2xl sm:text-[26px] font-bold tabular-nums tracking-tight ${
            balance < 0 ? "text-[#DC2626]" : "text-[#1E293B]"
          }`}
        >
          {formatRupiah(balance)}
        </p>
        <div className="mt-2">
          <span className="inline-block rounded bg-slate-100 border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            Sisa Saldo
          </span>
        </div>
      </article>
    </section>
  );
}
