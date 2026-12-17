"use client";

import { useRouter } from "next/navigation";
import SorryLogo from "@/presentation/components/error/SorryLogo";

interface ProductionErrorPageProps {
  /** Judul halaman error; default "Oops...". */
  title?: string;
  /** Pesan non-teknis untuk pengguna. */
  message?: string;
  /** Label tombol aksi; default "Muat Ulang". */
  actionLabel?: string;
  /** Path tujuan tombol aksi; default "/login". */
  actionHref?: string;
}

/**
 * Halaman error ramah pengguna untuk environment production.
 */
export default function ProductionErrorPage({
  title = "Oops...",
  message = "Maaf, terjadi kendala saat memuat halaman. Silakan muat ulang atau masuk kembali ke sistem.",
  actionLabel = "Muat Ulang",
  actionHref = "/login",
}: ProductionErrorPageProps) {
  const router = useRouter();

  /**
   * Mengarahkan pengguna ke halaman login.
   */
  function handleReload() {
    router.push(actionHref);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-white to-rose-50 px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200/80 bg-white/95 p-8 text-center shadow-2xl shadow-slate-200/70 backdrop-blur-sm sm:p-10">
        <SorryLogo />

        <h1 className="mt-8 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          {title}
        </h1>

        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-slate-600">
          {message}
        </p>

        <button
          type="button"
          onClick={handleReload}
          className="mt-8 inline-flex min-w-[180px] items-center justify-center rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
        >
          {actionLabel}
        </button>
      </div>
    </main>
  );
}
