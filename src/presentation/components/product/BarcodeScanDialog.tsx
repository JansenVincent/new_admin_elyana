"use client";

import { useEffect, useRef } from "react";

interface BarcodeScanDialogProps {
  /** Apakah popup scan ditampilkan. */
  visible: boolean;
  /** Dipanggil saat scanner selesai mengirim string barcode. */
  onScanned: (value: string) => void;
  /** Label tombol di bawah instruksi scan. */
  actionLabel?: string;
  /** Dipanggil saat tombol aksi ditekan. */
  onAction?: () => void;
}

/**
 * Ikon scan barcode untuk popup permintaan scan.
 */
function ScanIcon() {
  return (
    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg shadow-slate-300">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-10 w-10"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 7V5a1 1 0 011-1h2M17 4h2a1 1 0 011 1v2M20 17v2a1 1 0 01-1 1h-2M7 20H5a1 1 0 01-1-1v-2"
        />
        <path strokeLinecap="round" d="M7 8v8M10 8v8M13 8v8M16 8v8" />
        <path strokeLinecap="round" strokeWidth="2" className="text-amber-300" d="M5 12h14" />
      </svg>
    </div>
  );
}

/**
 * Popup permintaan scan. Alat scan mengirim teks seperti keyboard, lalu popup tertutup.
 */
export default function BarcodeScanDialog({
  visible,
  onScanned,
  actionLabel,
  onAction,
}: BarcodeScanDialogProps) {
  const onScannedRef = useRef(onScanned);

  useEffect(() => {
    onScannedRef.current = onScanned;
  }, [onScanned]);

  useEffect(() => {
    if (!visible) {
      return;
    }

    let buffer = "";
    let idleTimer: number | null = null;

    /**
     * Menyelesaikan scan jika buffer sudah berisi teks barcode.
     */
    function commitScan() {
      const value = buffer.trim();
      buffer = "";

      if (idleTimer !== null) {
        window.clearTimeout(idleTimer);
        idleTimer = null;
      }

      if (!value) {
        return;
      }

      onScannedRef.current(value);
    }

    /**
     * Menangkap karakter dari alat scan barcode.
     */
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Enter") {
        event.preventDefault();
        commitScan();
        return;
      }

      if (
        event.key.length !== 1 ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();
      buffer += event.key;

      if (idleTimer !== null) {
        window.clearTimeout(idleTimer);
      }

      idleTimer = window.setTimeout(commitScan, 400);
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (idleTimer !== null) {
        window.clearTimeout(idleTimer);
      }
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="barcode-scan-title"
    >
      <div className="w-full max-w-sm rounded-3xl bg-white px-8 py-10 text-center shadow-2xl">
        <ScanIcon />
        <p
          id="barcode-scan-title"
          className="mt-6 text-lg font-semibold text-slate-900"
        >
          Silakan melakukan scan barang
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Arahkan alat scan ke barcode. Hasil scan akan terisi otomatis.
        </p>
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="mt-6 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}
