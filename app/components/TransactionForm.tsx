"use client";

import { useState, useRef } from "react";
import {
  CATEGORIES,
  Transaction,
  TransactionCategory,
  TransactionType,
} from "../types/finance";
import {
  checkResponse,
  getErrorMessage,
} from "../utils/error";

interface TransactionFormProps {
  defaultDate: string;
  onAddTransaction: (transaction: Transaction) => void;
  editingTransaction: Transaction | null;
  onUpdateTransaction: (transaction: Transaction) => void;
  onCancelEdit: () => void;
}

export function TransactionForm({
  defaultDate,
  onAddTransaction,
  editingTransaction,
  onUpdateTransaction,
  onCancelEdit,
}: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>(
    editingTransaction?.type ?? "pemasukan",
  );

  const [amountInput, setAmountInput] = useState(
    editingTransaction?.amount.toString() ?? "",
  );

  const [category, setCategory] = useState<TransactionCategory>(
    editingTransaction?.category ?? "Gaji",
  );

  const [date, setDate] = useState(editingTransaction?.date ?? defaultDate);

  const [description, setDescription] = useState(
    editingTransaction?.description ?? "",
  );
  const [statusMessage, setStatusMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const numericAmount = Number(amountInput);
  const isAmountValid =
    /^\d+$/.test(amountInput) &&
    Number.isSafeInteger(numericAmount) &&
    numericAmount > 0;
  const isDateValid = date !== "";
  const isDescriptionValid =
    description.trim().length > 0 && description.trim().length <= 100;
  const isCategoryValid = CATEGORIES.includes(category);

  const isFormValid =
    isAmountValid &&
    isDateValid &&
    isDescriptionValid &&
    isCategoryValid &&
    (type === "pemasukan" || type === "pengeluaran");

  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFormError("");
    setStatusMessage("");

    const form = formRef.current;
    if (!form) return;

    if (!isFormValid || isSaving) {
      return;
    }

    setIsSaving(true);

    try {
      const res = await fetch("/api/transaksi", {
        method: editingTransaction ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingTransaction?.id,
          tanggal: date,
          jenis: type,
          kategori: category,
          jumlah: numericAmount,
          keterangan: description.trim(),
        }),
      });

      await checkResponse(res);

      const data = await res.json();

      const savedTransaction: Transaction = {
        id: String(data.id),
        type,
        amount: numericAmount,
        category,
        date,
        description: description.trim(),
      };

      if (editingTransaction) {
        onUpdateTransaction(savedTransaction);
      } else {
        onAddTransaction(savedTransaction);
      }

      setAmountInput("");
      setDescription("");
      setSubmitted(false);
      setStatusMessage("Transaksi berhasil disimpan ke database.");
      setTimeout(() => setStatusMessage(""), 3000);
    } catch (error) {
      console.error(error);
      setFormError(getErrorMessage(error));

    } finally {
      setIsSaving(false);
    }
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
        {editingTransaction ? "Edit Transaksi" : "Tambah Transaksi Baru"}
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
            Nominal (Rp){" "}
            <span aria-hidden="true" className="text-[#DC2626]">
              *
            </span>
          </label>
          <input
            id="nominal"
            name="nominal"
            type="text"
            inputMode="numeric"
            // required
            placeholder="Contoh: 50000"
            value={amountInput}
            onChange={(e) => setAmountInput(e.target.value)}
            className="field-control w-full min-h-[44px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] placeholder:text-slate-400 tabular-nums"
          />
          {submitted && !isAmountValid && (
            <p className="field-error mt-1 text-xs text-[#DC2626]">
              Masukkan nominal angka lebih dari 0.
            </p>
          )}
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
          {submitted && !isCategoryValid && (
            <p className="field-error mt-1 text-xs text-[#DC2626]">
              Pilih kategori transaksi yang valid.
            </p>
          )}
        </div>

        {/* Tanggal */}
        <div>
          <label
            htmlFor="tanggal"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Tanggal{" "}
            <span aria-hidden="true" className="text-[#DC2626]">
              *
            </span>
          </label>
          <input
            id="tanggal"
            name="tanggal"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="field-control w-full min-h-[44px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B]"
          />
          {submitted && !isDateValid && (
            <p className="field-error mt-1 text-xs text-[#DC2626]">
              Pilih tanggal transaksi.
            </p>
          )}
        </div>

        {/* Keterangan / Catatan */}
        <div>
          <label
            htmlFor="keterangan"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Keterangan / Catatan{" "}
            <span aria-hidden="true" className="text-[#DC2626]">
              *
            </span>
          </label>
          <input
            id="keterangan"
            name="keterangan"
            type="text"
            maxLength={100}
            placeholder="Misal: Gaji bulanan, makan siang, dll"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="field-control w-full min-h-[44px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] placeholder:text-slate-400"
          />
          {submitted && !isDescriptionValid && (
            <p className="field-error mt-1 text-xs text-[#DC2626]">
              Keterangan wajib diisi, maksimal 100 karakter.
            </p>
          )}
        </div>
        <p className="mt-1 text-right text-xs text-slate-400">
          {description.length}/100
        </p>
        
        {formError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <p className="font-semibold">
              Gagal menyimpan transaksi
            </p>

            <p className="mt-1">
              {formError}
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSaving}
          className="w-full min-h-[44px] rounded-lg bg-[#1E293B] hover:bg-slate-800 active:bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSaving
            ? "Menyimpan..."
            : editingTransaction
              ? "Simpan Perubahan"
              : "Simpan Transaksi"}
        </button>

        {editingTransaction && (
          <button
            type="button"
            onClick={onCancelEdit}
            disabled={isSaving}
            className="w-full rounded-lg border border-slate-300 py-3 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            Batal Edit
          </button>
        )}

        <div
          role="status"
          aria-live="polite"
          className="min-h-[18px] text-xs font-medium text-[#16A34A]"
        >
          {statusMessage}
        </div>
      </form>
    </section>
  );
}
