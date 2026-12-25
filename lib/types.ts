export type TransactionType = "pemasukan" | "pengeluaran";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string; // YYYY-MM-DD
  note?: string;
  createdAt: number;
}

export const STORAGE_KEY = "cashflow-transactions";

export const KATEGORI_PEMASUKAN = [
  "Gaji",
  "Bonus",
  "Usaha",
  "Investasi",
  "Hadiah",
  "Lainnya",
] as const;

export const KATEGORI_PENGELUARAN = [
  "Makan & Minum",
  "Transportasi",
  "Belanja",
  "Tagihan & Utilitas",
  "Hiburan",
  "Kesehatan",
  "Pendidikan",
  "Lainnya",
] as const;
