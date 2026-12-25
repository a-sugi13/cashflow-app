"use client";

import { useEffect, useMemo, useState } from "react";
import {
  formatBulan,
  getCurrentMonth,
  loadTransactions,
  saveTransactions,
} from "../lib/format";
import { Transaction } from "../lib/types";
import { SummaryCards } from "./SummaryCards";
import { TransactionForm } from "./TransactionForm";
import { TransactionList } from "./TransactionList";

export function CashFlowApp() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentMonth, setCurrentMonth] = useState<string>("");
  const [selectedMonth, setSelectedMonth] = useState<string>("semua");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  useEffect(() => {
    const month = getCurrentMonth();
    setCurrentMonth(month);
    setSelectedMonth(month);
    setTransactions(loadTransactions());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    saveTransactions(transactions);
  }, [transactions, isLoaded]);

  const monthOptions = useMemo(() => {
    const months = new Set<string>();
    if (currentMonth) months.add(currentMonth);
    for (const tx of transactions) {
      if (tx.date && tx.date.length >= 7) {
        months.add(tx.date.slice(0, 7));
      }
    }
    return Array.from(months).sort((a, b) => b.localeCompare(a));
  }, [transactions, currentMonth]);

  const filteredTransactions = useMemo(() => {
    const list =
      selectedMonth === "semua"
        ? transactions
        : transactions.filter((tx) => tx.date.startsWith(selectedMonth));

    return [...list].sort((a, b) => {
      const dateCmp = b.date.localeCompare(a.date);
      if (dateCmp !== 0) return dateCmp;
      return b.createdAt - a.createdAt;
    });
  }, [transactions, selectedMonth]);

  const { totalPemasukan, totalPengeluaran, saldo } = useMemo(() => {
    let pemasukan = 0;
    let pengeluaran = 0;
    for (const tx of filteredTransactions) {
      if (tx.type === "pemasukan") {
        pemasukan += tx.amount;
      } else {
        pengeluaran += tx.amount;
      }
    }
    return {
      totalPemasukan: pemasukan,
      totalPengeluaran: pengeluaran,
      saldo: pemasukan - pengeluaran,
    };
  }, [filteredTransactions]);

  function handleOpenAdd() {
    setEditingTx(null);
    setIsFormOpen(true);
  }

  function handleOpenEdit(tx: Transaction) {
    setEditingTx(tx);
    setIsFormOpen(true);
  }

  function handleSave(data: Omit<Transaction, "id" | "createdAt">) {
    if (editingTx) {
      setTransactions((prev) =>
        prev.map((tx) =>
          tx.id === editingTx.id
            ? { ...tx, ...data }
            : tx
        )
      );
    } else {
      const newTx: Transaction = {
        ...data,
        id:
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        createdAt: Date.now(),
      };
      setTransactions((prev) => [newTx, ...prev]);
      if (selectedMonth !== "semua" && !data.date.startsWith(selectedMonth)) {
        setSelectedMonth(data.date.slice(0, 7));
      }
    }
    setIsFormOpen(false);
    setEditingTx(null);
  }

  function handleDelete(id: string) {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-28 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">
              Cash Flow
            </h1>
            <p className="text-xs text-slate-500">
              Pencatat pemasukan &amp; pengeluaran
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenAdd}
            className="hidden min-h-[44px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white shadow-xs transition hover:bg-slate-800 sm:inline-flex"
          >
            <span aria-hidden="true">+</span> Tambah
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl space-y-5 px-4 py-5">
        {/* Ringkasan */}
        <SummaryCards
          totalPemasukan={totalPemasukan}
          totalPengeluaran={totalPengeluaran}
          saldo={saldo}
        />

        {/* Filter Bulan */}
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900">
            Riwayat Transaksi
          </h2>
          <label className="sr-only" htmlFor="filter-month">
            Filter berdasarkan bulan
          </label>
          <select
            id="filter-month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 shadow-xs outline-none focus:border-slate-900"
          >
            <option value="semua">Semua Bulan</option>
            {monthOptions.map((m) => (
              <option key={m} value={m}>
                {formatBulan(m)}
              </option>
            ))}
          </select>
        </div>

        {/* Daftar Transaksi */}
        {!isLoaded ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Memuat transaksi...
          </div>
        ) : (
          <TransactionList
            transactions={filteredTransactions}
            onEdit={handleOpenEdit}
            onDelete={handleDelete}
            onAddNew={handleOpenAdd}
            isFilteredEmpty={transactions.length > 0}
          />
        )}
      </main>

      {/* Tombol Tambah mengambang untuk layar HP */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 p-3 backdrop-blur sm:hidden">
        <button
          type="button"
          onClick={handleOpenAdd}
          className="min-h-[52px] w-full rounded-2xl bg-slate-900 text-base font-semibold text-white shadow-sm transition active:scale-[0.99]"
        >
          + Tambah Transaksi
        </button>
      </div>

      {/* Modal Form Tambah / Edit */}
      {isFormOpen && (
        <TransactionForm
          initialData={editingTx}
          onSave={handleSave}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingTx(null);
          }}
        />
      )}
    </div>
  );
}
