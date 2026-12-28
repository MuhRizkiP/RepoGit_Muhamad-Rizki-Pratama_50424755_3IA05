"use client";

import { FilterType, Transaction } from "../types/finance";
import {
  formatBulanLabel,
  formatRupiah,
  formatTanggalPendek,
} from "../utils/format";

interface TransactionRecapProps {
  transactions: Transaction[];
  filterType: FilterType;
  onFilterTypeChange: (type: FilterType) => void;
  filterMonth: string;
  onFilterMonthChange: (month: string) => void;
  availableMonths: string[];
  monthIncome: number;
  monthExpense: number;
  onEditTransaction: (trx: Transaction) => void;
  onDeleteTransaction: (id: string) => void;
}

export function TransactionRecap({
  transactions,
  filterType,
  onFilterTypeChange,
  filterMonth,
  onFilterMonthChange,
  availableMonths,
  monthIncome,
  monthExpense,
  onEditTransaction,
  onDeleteTransaction,
}: TransactionRecapProps) {
  const totalInTable = transactions.reduce(
    (sum, t) => (t.type === "pemasukan" ? sum + t.amount : sum),
    0
  );
  const totalOutTable = transactions.reduce(
    (sum, t) => (t.type === "pengeluaran" ? sum + t.amount : sum),
    0
  );
  const balanceInTable = totalInTable - totalOutTable;

  // Comparison bar percentages for the selected month
  const totalFlow = monthIncome + monthExpense;
  const incomeSharePercent =
    totalFlow > 0 ? Math.round((monthIncome / totalFlow) * 1000) / 10 : 0;
  const expenseSharePercent =
    totalFlow > 0 ? Math.round((monthExpense / totalFlow) * 1000) / 10 : 0;

  const expenseVsIncomeRatio =
    monthIncome > 0
      ? ((monthExpense / monthIncome) * 100).toFixed(1)
      : monthExpense > 0
      ? "100.0"
      : "0.0";

  return (
    <section
      aria-labelledby="rekap-heading"
      className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-4"
    >
      {/* Header & Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="rekap-heading" className="text-base font-bold text-[#1E293B]">
          Rekap &amp; Riwayat Transaksi
        </h2>

        <search className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Filter jenis transaksi"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5"
          >
            {(
              [
                { value: "semua", label: "Semua" },
                { value: "pemasukan", label: "Pemasukan" },
                { value: "pengeluaran", label: "Pengeluaran" },
              ] as const
            ).map((item) => {
              const active = filterType === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => onFilterTypeChange(item.value)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    active
                      ? "bg-white text-[#1E293B] border border-slate-200 shadow-2xs"
                      : "text-slate-600 hover:text-[#1E293B]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <label htmlFor="filter-bulan" className="sr-only">
            Filter bulan
          </label>
          <select
            id="filter-bulan"
            value={filterMonth}
            onChange={(e) => onFilterMonthChange(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-[#1E293B]"
          >
            <option value="semua">Semua Bulan</option>
            {availableMonths.map((month) => (
              <option key={month} value={month}>
                {formatBulanLabel(month)}
              </option>
            ))}
          </select>
        </search>
      </div>

      {/* Horizontal Comparison Bar */}
      <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5">
        <div className="flex items-center justify-between text-xs font-semibold text-[#1E293B] mb-2">
          <span>
            Rasio Pengeluaran vs Pemasukan ({expenseVsIncomeRatio}%)
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Perbandingan Pemasukan dan Pengeluaran"
          aria-valuenow={Number(expenseVsIncomeRatio)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden flex"
        >
          {totalFlow > 0 && (
            <>
              <div
                style={{ width: `${incomeSharePercent}%` }}
                className="h-full bg-[#16A34A] transition-all duration-300"
                title={`Pemasukan: ${formatRupiah(monthIncome)}`}
              />
              <div
                style={{ width: `${expenseSharePercent}%` }}
                className="h-full bg-[#DC2626] transition-all duration-300 border-l border-white"
                title={`Pengeluaran: ${formatRupiah(monthExpense)}`}
              />
            </>
          )}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 tabular-nums">
          <span>
            Masuk:{" "}
            <strong className="font-semibold text-[#1E293B]">
              {formatRupiah(monthIncome)}
            </strong>{" "}
            ({monthIncome > 0 ? "100%" : "0%"})
          </span>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <span>
            Keluar:{" "}
            <strong className="font-semibold text-[#1E293B]">
              {formatRupiah(monthExpense)}
            </strong>{" "}
            ({expenseVsIncomeRatio}%)
          </span>
        </div>
      </div>

      {/* Transaction History Table */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby="rekap-heading"
        className="table-wrapper"
      >
        <table className="responsive-table w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
              <th className="py-2.5 px-3">Tanggal</th>
              <th className="py-2.5 px-3">Keterangan</th>
              <th className="py-2.5 px-3">Kategori</th>
              <th className="py-2.5 px-3">Jenis</th>
              <th className="py-2.5 px-3 text-right">Nominal</th>
              <th className="py-2.5 px-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {transactions.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="py-8 text-center text-sm text-slate-500"
                >
                  Belum ada transaksi untuk filter yang dipilih.
                </td>
              </tr>
            ) : (
              transactions.map((trx) => {
                const isIncome = trx.type === "pemasukan";
                return (
                  <tr
                    key={trx.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td
                      data-label="Tanggal"
                      className="py-3 px-3 text-slate-600 whitespace-nowrap tabular-nums"
                    >
                      {formatTanggalPendek(trx.date)}
                    </td>
                    <td
                      data-label="Keterangan"
                      className="py-3 px-3 font-medium text-[#1E293B]"
                    >
                      {trx.description}
                    </td>
                    <td
                      data-label="Kategori"
                      className="py-3 px-3 text-slate-600 whitespace-nowrap"
                    >
                      {trx.category}
                    </td>
                    <td data-label="Jenis" className="py-3 px-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${
                          isIncome
                            ? "bg-emerald-50 text-[#16A34A]"
                            : "bg-red-50 text-[#DC2626]"
                        }`}
                      >
                        {isIncome ? "Pemasukan" : "Pengeluaran"}
                      </span>
                    </td>
                    <td
                      data-label="Nominal"
                      className="py-3 px-3 text-right font-semibold text-[#1E293B] whitespace-nowrap tabular-nums"
                    >
                      {formatRupiah(trx.amount)}
                    </td>
                    <td data-label="Aksi" className="py-3 px-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onEditTransaction(trx)}
                        className="mr-3 text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                      > Edit
                      </button>
                      
                      <button
                        type="button"
                        onClick={() => onDeleteTransaction(trx.id)}
                        aria-label={`Hapus transaksi ${trx.description}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#DC2626] hover:text-red-700 hover:underline cursor-pointer"
                      >
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 7l-.867 12.142A2 2 0 0 1 16.138 21H7.862a2 2 0 0 1-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3m-9 0h10"
                          />
                        </svg>
                        <span>Hapus</span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Bottom Summary Row */}
      <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 tabular-nums">
        <span>
          Total Terdata:{" "}
          <strong className="font-semibold text-[#1E293B]">
            {transactions.length} Transaksi
          </strong>
        </span>
        <span>
          Total Masuk:{" "}
          <strong className="font-semibold text-[#16A34A]">
            {formatRupiah(totalInTable)}
          </strong>
        </span>
        <span>
          Total Keluar:{" "}
          <strong className="font-semibold text-[#DC2626]">
            {formatRupiah(totalOutTable)}
          </strong>
        </span>
        <span>
          Saldo:{" "}
          <strong className="font-semibold text-[#1E293B]">
            {formatRupiah(balanceInTable)}
          </strong>
        </span>
      </div>
    </section>
  );
}
