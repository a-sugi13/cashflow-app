"use client";

import { formatRupiah } from "../lib/format";

interface SummaryCardsProps {
  totalPemasukan: number;
  totalPengeluaran: number;
  saldo: number;
}

export function SummaryCards({
  totalPemasukan,
  totalPengeluaran,
  saldo,
}: SummaryCardsProps) {
  return (
    <section aria-label="Ringkasan Keuangan" className="grid gap-3">
      <div className="rounded-2xl bg-slate-900 p-5 text-white shadow-sm">
        <p className="text-sm font-medium text-slate-300">Saldo</p>
        <p
          className={`mt-1 text-3xl font-bold tracking-tight sm:text-4xl ${
            saldo < 0 ? "text-red-400" : "text-white"
          }`}
        >
          {formatRupiah(saldo)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white"
              aria-hidden="true"
            >
              ↓
            </span>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
              Pemasukan
            </p>
          </div>
          <p className="mt-2 truncate text-lg font-bold text-emerald-700 sm:text-xl">
            {formatRupiah(totalPemasukan)}
          </p>
        </div>

        <div className="rounded-2xl border border-red-100 bg-red-50 p-4">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white"
              aria-hidden="true"
            >
              ↑
            </span>
            <p className="text-xs font-semibold uppercase tracking-wide text-red-800">
              Pengeluaran
            </p>
          </div>
          <p className="mt-2 truncate text-lg font-bold text-red-700 sm:text-xl">
            {formatRupiah(totalPengeluaran)}
          </p>
        </div>
      </div>
    </section>
  );
}
