"use client";

import { useState } from "react";
import { formatRupiah, formatTanggal } from "../lib/format";
import { Transaction } from "../lib/types";

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (tx: Transaction) => void;
  onDelete: (id: string) => void;
  onAddNew: () => void;
  isFilteredEmpty: boolean;
}

export function TransactionList({
  transactions,
  onEdit,
  onDelete,
  onAddNew,
  isFilteredEmpty,
}: TransactionListProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  if (transactions.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <div
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-2xl"
          aria-hidden="true"
        >
          💸
        </div>
        <h3 className="mt-4 text-base font-bold text-slate-900">
          {isFilteredEmpty
            ? "Belum ada transaksi di bulan ini"
            : "Belum ada transaksi"}
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          {isFilteredEmpty
            ? "Coba pilih bulan lain atau tambahkan transaksi baru untuk bulan ini."
            : "Mulai catat pemasukan dan pengeluaranmu agar keuangan lebih terkontrol."}
        </p>
        <button
          type="button"
          onClick={onAddNew}
          className="mt-5 min-h-[48px] rounded-xl bg-slate-900 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
        >
          + Tambah Transaksi Pertama
        </button>
      </div>
    );
  }

  return (
    <ul className="space-y-3" aria-label="Daftar transaksi">
      {transactions.map((tx) => {
        const isIncome = tx.type === "pemasukan";
        const isConfirming = confirmDeleteId === tx.id;

        return (
          <li
            key={tx.id}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <span
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base font-bold ${
                    isIncome
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-red-100 text-red-700"
                  }`}
                  aria-hidden="true"
                >
                  {isIncome ? "↓" : "↑"}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900">
                    {tx.category}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatTanggal(tx.date)}
                  </p>
                  {tx.note && (
                    <p className="mt-1 break-words text-sm text-slate-600">
                      {tx.note}
                    </p>
                  )}
                </div>
              </div>

              <div className="shrink-0 text-right">
                <p
                  className={`text-base font-bold ${
                    isIncome ? "text-emerald-700" : "text-red-700"
                  }`}
                >
                  {isIncome ? "+" : "-"}
                  {formatRupiah(tx.amount)}
                </p>
                <span
                  className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    isIncome
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {isIncome ? "Pemasukan" : "Pengeluaran"}
                </span>
              </div>
            </div>

            {isConfirming ? (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-red-50 p-3">
                <p className="text-xs font-medium text-red-800">
                  Yakin ingin menghapus transaksi ini?
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onDelete(tx.id);
                      setConfirmDeleteId(null);
                    }}
                    className="min-h-[40px] rounded-lg bg-red-600 px-3 text-xs font-semibold text-white"
                  >
                    Ya, Hapus
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-3 flex justify-end gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => onEdit(tx)}
                  className="min-h-[40px] rounded-lg border border-slate-200 bg-slate-50 px-4 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(tx.id)}
                  className="min-h-[40px] rounded-lg border border-red-200 bg-red-50 px-4 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                >
                  Hapus
                </button>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
