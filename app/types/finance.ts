export type TransactionType = "pemasukan" | "pengeluaran";

export type TransactionCategory =
  | "Gaji"
  | "Uang Saku"
  | "Makan"
  | "Transportasi"
  | "Tagihan"
  | "Lainnya";

export type FilterType = "semua" | TransactionType;

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: TransactionCategory;
  date: string; // Format: YYYY-MM-DD
  description: string;
}

export interface TransactionResponse {
  id: number;
  tanggal: string;
  jenis: TransactionType;
  kategori: TransactionCategory;
  jumlah: string;
  keterangan: string | null;
}

export const CATEGORIES: TransactionCategory[] = [
  "Gaji",
  "Uang Saku",
  "Makan",
  "Transportasi",
  "Tagihan",
  "Lainnya",
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "trx-1",
    date: "2026-12-05",
    description: "Gaji Bulanan",
    category: "Gaji",
    type: "pemasukan",
    amount: 3500000,
  },
  {
    id: "trx-2",
    date: "2026-12-07",
    description: "Makan Siang",
    category: "Makan",
    type: "pengeluaran",
    amount: 45000,
  },
  {
    id: "trx-3",
    date: "2026-12-10",
    description: "Uang Saku Bulanan",
    category: "Uang Saku",
    type: "pemasukan",
    amount: 750000,
  },
  {
    id: "trx-4",
    date: "2026-12-12",
    description: "Isi Bensin Motor",
    category: "Transportasi",
    type: "pengeluaran",
    amount: 50000,
  },
  {
    id: "trx-5",
    date: "2026-12-15",
    description: "Bayar Kosan & WiFi",
    category: "Tagihan",
    type: "pengeluaran",
    amount: 1200000,
  },
  {
    id: "trx-6",
    date: "2026-12-18",
    description: "Belanja Bulanan",
    category: "Lainnya",
    type: "pengeluaran",
    amount: 555000,
  },
  {
    id: "trx-7",
    date: "2026-11-05",
    description: "Gaji Bulan November",
    category: "Gaji",
    type: "pemasukan",
    amount: 3500000,
  },
  {
    id: "trx-8",
    date: "2026-11-16",
    description: "Bayar Listrik & Internet",
    category: "Tagihan",
    type: "pengeluaran",
    amount: 620000,
  },
];
