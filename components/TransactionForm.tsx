"use client";

import { FormEvent, useState } from "react";
import { formatRupiah, getTodayISO } from "../lib/format";
import {
  KATEGORI_PEMASUKAN,
  KATEGORI_PENGELUARAN,
  Transaction,
  TransactionType,
} from "../lib/types";

interface TransactionFormProps {
  initialData?: Transaction | null;
  onSave: (data: Omit<Transaction, "id" | "createdAt">) => void;
  onCancel: () => void;
}

export function TransactionForm({
  initialData,
  onSave,
  onCancel,
}: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>(
    initialData?.type ?? "pengeluaran"
  );
  const [amountInput, setAmountInput] = useState<string>(
    initialData ? String(initialData.amount) : ""
  );
  const [category, setCategory] = useState<string>(
    initialData?.category ?? KATEGORI_PENGELUARAN[0]
  );
  const [date, setDate] = useState<string>(initialData?.date ?? getTodayISO());
  const [note, setNote] = useState<string>(initialData?.note ?? "");
  const [error, setError] = useState<string>("");

  const categories =
    type === "pemasukan" ? KATEGORI_PEMASUKAN : KATEGORI_PENGELUARAN;

  const parsedAmount = Number(amountInput.replace(/[^\d]/g, ""));

  function handleTypeChange(nextType: TransactionType) {
    setType(nextType);
    const nextCategories =
      nextType === "pemasukan" ? KATEGORI_PEMASUKAN : KATEGORI_PENGELUARAN;
    if (!nextCategories.includes(category as never)) {
      setCategory(nextCategories[0]);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!parsedAmount || parsedAmount <= 0) {
      setError("Nominal harus lebih dari Rp 0.");
      return;
    }
    if (!category) {
      setError("Silakan pilih kategori.");
      return;
    }
    if (!date) {
      setError("Silakan pilih tanggal.");
      return;
    }

    setError("");
    onSave({
      type,
      amount: parsedAmount,
      category,
      date,
      note: note.trim() || undefined,
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-modal-title"
    >
      <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-3xl sm:p-6">
        <div className="flex items-center justify-between">
          <h2
            id="form-modal-title"
            className="text-lg font-bold text-slate-900"
          >
            {initialData ? "Edit Transaksi" : "Tambah Transaksi"}
          </h2>
          <button
            type="button"
            onClick={onCancel}
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            aria-label="Tutup form"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {/* Tipe transaksi */}
          <div>
            <span className="mb-1.5 block text-sm font-medium text-slate-700">
              Tipe Transaksi
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleTypeChange("pemasukan")}
                className={`min-h-[48px] rounded-xl border text-sm font-semibold transition ${
                  type === "pemasukan"
                    ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                Pemasukan
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange("pengeluaran")}
                className={`min-h-[48px] rounded-xl border text-sm font-semibold transition ${
                  type === "pengeluaran"
                    ? "border-red-600 bg-red-600 text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                Pengeluaran
              </button>
            </div>
          </div>

          {/* Nominal */}
          <div>
            <label
              htmlFor="tx-amount"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Nominal (Rp)
            </label>
            <input
              id="tx-amount"
              type="text"
              inputMode="numeric"
              placeholder="Contoh: 50000"
              value={amountInput}
              onChange={(e) => {
                const digitsOnly = e.target.value.replace(/[^\d]/g, "");
                setAmountInput(digitsOnly);
              }}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 text-base font-medium text-slate-900 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              required
            />
            {parsedAmount > 0 && (
              <p className="mt-1 text-xs font-medium text-slate-500">
                {formatRupiah(parsedAmount)}
              </p>
            )}
          </div>

          {/* Kategori */}
          <div>
            <label
              htmlFor="tx-category"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Kategori
            </label>
            <select
              id="tx-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Tanggal */}
          <div>
            <label
              htmlFor="tx-date"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Tanggal
            </label>
            <input
              id="tx-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              required
            />
          </div>

          {/* Catatan */}
          <div>
            <label
              htmlFor="tx-note"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Catatan <span className="font-normal text-slate-400">(opsional)</span>
            </label>
            <textarea
              id="tx-note"
              rows={2}
              placeholder="Contoh: Makan siang di warteg"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="min-h-[48px] flex-1 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className={`min-h-[48px] flex-1 rounded-xl px-4 text-sm font-semibold text-white shadow-sm transition ${
                type === "pemasukan"
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : "bg-red-600 hover:bg-red-700"
              }`}
            >
              {initialData ? "Simpan Perubahan" : "Simpan Transaksi"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
