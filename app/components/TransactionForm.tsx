"use client";

import { useState, useRef } from "react";
import {
  CATEGORIES,
  Transaction,
  TransactionCategory,
  TransactionType,
} from "../types/finance";

interface TransactionFormProps {
  defaultDate: string;
  onAddTransaction: (transaction: Omit<Transaction, "id">) => void;
}

export function TransactionForm({
  defaultDate,
  onAddTransaction,
}: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>("pemasukan");
  const [amountInput, setAmountInput] = useState("");
  const [category, setCategory] = useState<TransactionCategory>("Gaji");
  const [date, setDate] = useState(defaultDate);
  const [description, setDescription] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const numericAmount = Number(amountInput.replace(/\D/g, ""));
    if (!numericAmount || numericAmount <= 0) {
      return;
    }

    onAddTransaction({
      type,
      amount: numericAmount,
      category,
      date,
      description: description.trim(),
    });

    setAmountInput("");
    setDescription("");
    setStatusMessage("Transaksi berhasil disimpan.");
    setTimeout(() => setStatusMessage(""), 3000);
  };

  return (
    <section
      aria-labelledby="form-transaksi-heading"
      className="bg-white border border-slate-200 rounded-xl p-5"
    >
      <h2
        id="form-transaksi-heading"
        className="text-base font-bold text-[#1E293B] mb-4"
      >
        Tambah Transaksi Baru
      </h2>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        aria-labelledby="form-transaksi-heading"
        className="space-y-4"
        noValidate
      >
        {/* Jenis Transaksi */}
        <fieldset>
          <legend className="block text-xs font-semibold text-slate-700 mb-2">
            Jenis Transaksi
          </legend>
          <div className="grid grid-cols-2 gap-2.5">
            <label
              className={`flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-lg border text-sm font-medium cursor-pointer transition-colors ${
                type === "pemasukan"
                  ? "border-[#16A34A] bg-emerald-50/70 text-[#1E293B]"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <input
                type="radio"
                name="type"
                value="pemasukan"
                checked={type === "pemasukan"}
                onChange={() => setType("pemasukan")}
                className="sr-only"
              />
              <span
                className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                  type === "pemasukan"
                    ? "border-[#16A34A] bg-[#16A34A] text-white"
                    : "border-slate-300 bg-white"
                }`}
                aria-hidden="true"
              >
                {type === "pemasukan" && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </span>
              <span>Pemasukan</span>
            </label>

            <label
              className={`flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-lg border text-sm font-medium cursor-pointer transition-colors ${
                type === "pengeluaran"
                  ? "border-[#DC2626] bg-red-50/70 text-[#1E293B]"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <input
                type="radio"
                name="type"
                value="pengeluaran"
                checked={type === "pengeluaran"}
                onChange={() => setType("pengeluaran")}
                className="sr-only"
              />
              <span
                className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                  type === "pengeluaran"
                    ? "border-[#DC2626] bg-[#DC2626] text-white"
                    : "border-slate-300 bg-white"
                }`}
                aria-hidden="true"
              >
                {type === "pengeluaran" && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </span>
              <span>Pengeluaran</span>
            </label>
          </div>
        </fieldset>

        {/* Nominal (Rp) */}
        <div>
          <label
            htmlFor="nominal"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Nominal (Rp) <span aria-hidden="true" className="text-[#DC2626]">*</span>
          </label>
          <input
            id="nominal"
            name="nominal"
            type="text"
            inputMode="numeric"
            pattern="[1-9][0-9]*"
            required
            placeholder="Contoh: 50000"
            value={amountInput}
            onChange={(e) => {
              const digitsOnly = e.target.value.replace(/\D/g, "");
              setAmountInput(digitsOnly);
            }}
            className="field-control w-full min-h-[44px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] placeholder:text-slate-400 tabular-nums"
          />
          <p className="field-error mt-1 text-xs text-[#DC2626]">
            Masukkan nominal angka lebih dari 0.
          </p>
        </div>

        {/* Kategori */}
        <div>
          <label
            htmlFor="kategori"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Kategori
          </label>
          <select
            id="kategori"
            name="kategori"
            value={category}
            onChange={(e) => setCategory(e.target.value as TransactionCategory)}
            className="w-full min-h-[44px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B]"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Tanggal */}
        <div>
          <label
            htmlFor="tanggal"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Tanggal <span aria-hidden="true" className="text-[#DC2626]">*</span>
          </label>
          <input
            id="tanggal"
            name="tanggal"
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="field-control w-full min-h-[44px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B]"
          />
          <p className="field-error mt-1 text-xs text-[#DC2626]">
            Pilih tanggal transaksi.
          </p>
        </div>

        {/* Keterangan / Catatan */}
        <div>
          <label
            htmlFor="keterangan"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Keterangan / Catatan{" "}
            <span aria-hidden="true" className="text-[#DC2626]">*</span>
          </label>
          <input
            id="keterangan"
            name="keterangan"
            type="text"
            required
            maxLength={100}
            placeholder="Misal: Gaji bulanan, makan siang, dll"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="field-control w-full min-h-[44px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] placeholder:text-slate-400"
          />
          <p className="field-error mt-1 text-xs text-[#DC2626]">
            Masukkan keterangan transaksi.
          </p>
        </div>

        <button
          type="submit"
          className="w-full min-h-[44px] rounded-lg bg-[#1E293B] hover:bg-slate-800 active:bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 transition-colors cursor-pointer"
        >
          Simpan Transaksi
        </button>

        <div role="status" aria-live="polite" className="min-h-[18px] text-xs font-medium text-[#16A34A]">
          {statusMessage}
        </div>
      </form>
    </section>
  );
}
