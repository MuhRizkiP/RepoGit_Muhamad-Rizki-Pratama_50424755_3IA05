"use client";

import { useEffect, useMemo, useState } from "react";
import { Header } from "./components/Header";
import { KpiCards } from "./components/KpiCards";
import { TransactionForm } from "./components/TransactionForm";
import { TransactionRecap } from "./components/TransactionRecap";
import {
  FilterType,
  Transaction,
  TransactionResponse,
} from "./types/finance";
import {
  formatBulanLabel,
  getMonthKey,
  getLocalDate,
  getDateLabel,
} from "./utils/format";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { DashboardSkeleton } from "./components/DashboardSkeleton";

export default function HomePage() {
  const [today, setToday] = useState<Date | null>(null);

  useEffect(()=> {
    const timer = window.setTimeout(()=>{
      setToday(new Date());
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  if (!today){
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner message="Memuat halaman...."/>
      </div>
    );
  }
  return <FinanceDashboard today={today} />;
}

function FinanceDashboard({today}: {today: Date}){
  const CURRENT_DATE_ISO = getLocalDate(today);
  const CURRENT_DATE_LABEL= getDateLabel(today);
  const DEFAULT_MONTH = getMonthKey(CURRENT_DATE_ISO);
  const [transactions, setTransactions]=
    useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");


  const [filterType, setFilterType] = useState<FilterType>("semua");
  const [filterMonth, setFilterMonth] = useState<string>(DEFAULT_MONTH);
  const [editingTransaction, setEditingTransaction] = useState< Transaction | null>(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await fetch("/api/transaksi");

        if (!response.ok) {
          throw new Error("Gagal mengambil transaksi");
        }

        const data: TransactionResponse[] = await response.json();

        const formattedData: Transaction[] = data.map((item)=> ({
          id: String(item.id),
          type: item.jenis,
          amount: Number(item.jumlah),
          category: item.kategori,
          date: item.tanggal,
          description: item.keterangan ?? "",
        }));

        setTransactions(formattedData);

      } catch (error) {
        console.error(error);

        setErrorMessage(
          "Gagal mengambil data transaksi."
        );
      }finally{
        setIsLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const availableMonths = useMemo(() => {
    const months = new Set<string>([DEFAULT_MONTH]);
    transactions.forEach((trx) => {
      months.add(getMonthKey(trx.date));
    });
    return Array.from(months).sort((a, b) => b.localeCompare(a));
  }, [transactions, DEFAULT_MONTH]);

  const monthTransactions = useMemo(() => {
    if (filterMonth === "semua") return transactions;
    return transactions.filter((trx) => getMonthKey(trx.date) === filterMonth);
  }, [transactions, filterMonth]);

  const filteredTransactions = useMemo(() => {
    return monthTransactions
      .filter((trx) =>
        filterType === "semua" ? true : trx.type === filterType
      )
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [monthTransactions, filterType]);

  const { monthIncome, monthExpense, monthBalance } = useMemo(() => {
    let income = 0;
    let expense = 0;
    for (const trx of monthTransactions) {
      if (trx.type === "pemasukan") {
        income += trx.amount;
      } else {
        expense += trx.amount;
      }
    }
    return {
      monthIncome: income,
      monthExpense: expense,
      monthBalance: income - expense,
    };
  }, [monthTransactions]);

  const handleAddTransaction = (newTrx: Transaction) => {
    setTransactions((prev) => [...prev, newTrx]);

    const createdMonth = getMonthKey(newTrx.date);

    if (filterMonth !== "semua" && filterMonth !== createdMonth) {
      setFilterMonth(createdMonth);
    }
  };

  const handleEditTransaction = (trx: Transaction) => {
    setEditingTransaction(trx);
  };

  const handleUpdateTransaction = (
    updatedTransaction: Transaction
  ) => {
    setTransactions((prev)=>
      prev.map((trx)=>
        trx.id === updatedTransaction.id
          ? updatedTransaction 
          : trx
      )
    );

    if (filterMonth !== "semua"){
      setFilterMonth(getMonthKey(updatedTransaction.date));
    }

    setFilterType("semua");
    setEditingTransaction(null);
  };

  const handleCancelEdit = () => {
    setEditingTransaction(null)
  }
  
  const handleDeleteTransaction = async (id: string) => {
    const confirmation = window.confirm(
      "Apakah anda yakin ingin menghapus transaksi ini? "
    );
    if (!confirmation) return;

    try{
      const response = await fetch(
        `/api/transaksi?id=${encodeURIComponent(id)}`,
        {
          method: "DELETE",
        }
      );

    if (!response.ok){
      throw new Error ("Gagal menghapus transaksi");
    }
    setTransactions((prev)=>
      prev.filter((trx)=>trx.id !== id)
    );

    setEditingTransaction((prev) =>
      prev?.id === id ? null : prev
    );

  } catch (error){
    console.error(error);
    alert("Transaksi gagal!")
  }
  };

  const periodLabel =
    filterMonth === "semua"
      ? "semua periode"
      : filterMonth === DEFAULT_MONTH
      ? "bulan ini"
      : formatBulanLabel(filterMonth);

    if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC]">
        <Header currentDateLabel={CURRENT_DATE_LABEL} />

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <LoadingSpinner message="Memuat transaksi..." />

          <DashboardSkeleton />
        </main>
      </div>
    );
  }

    if (errorMessage) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
          <div
            role="alert"
            className="w-full max-w-md rounded-xl border border-red-200 bg-white p-8 text-center"
          >
            <h2 className="text-lg font-bold text-red-600">
              Terjadi Kesalahan
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              {errorMessage}
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Coba Lagi
            </button>
          </div>
        </div>
      );
    }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Header currentDateLabel={CURRENT_DATE_LABEL} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <KpiCards
          totalIncome={monthIncome}
          totalExpense={monthExpense}
          balance={monthBalance}
          periodLabel={periodLabel}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4">
            <TransactionForm
              key={editingTransaction?.id ?? "new"}
              defaultDate={CURRENT_DATE_ISO}
              onAddTransaction={handleAddTransaction}
              editingTransaction={editingTransaction}
              onUpdateTransaction={handleUpdateTransaction}
              onCancelEdit={handleCancelEdit}
            />
          </div>

          <div className="lg:col-span-8">
            <TransactionRecap
              transactions={filteredTransactions}
              filterType={filterType}
              onFilterTypeChange={setFilterType}
              filterMonth={filterMonth}
              onFilterMonthChange={setFilterMonth}
              availableMonths={availableMonths}
              monthIncome={monthIncome}
              monthExpense={monthExpense}
              onEditTransaction={handleEditTransaction}
              onDeleteTransaction={handleDeleteTransaction}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
