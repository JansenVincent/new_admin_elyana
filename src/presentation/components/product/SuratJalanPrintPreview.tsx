"use client";

import type { SuratJalanPrintDocument } from "@/domain/entities/SuratJalan";
import { formatSuratJalanProductLabel } from "@/shared/utils/suratJalanValidation";

const PRINT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

interface SuratJalanPrintPreviewProps {
  /** Dokumen yang ditampilkan di atas halaman. */
  document: SuratJalanPrintDocument;
  /** Menutup tampilan pratinjau. */
  onClose: () => void;
}

/**
 * Mengubah tanggal database (YYYY-MM-DD) menjadi format 17-Nov-2025.
 */
function formatPrintDate(value: string | null): string {
  if (!value) {
    return "-";
  }

  const [year, month, day] = value.split("-");
  const monthIndex = Number(month) - 1;

  if (!year || !day || monthIndex < 0 || monthIndex > 11) {
    return value;
  }

  return `${Number(day)}-${PRINT_MONTHS[monthIndex]}-${year}`;
}

/**
 * Memformat angka kuantitas dengan pemisah ribuan.
 */
function formatQuantity(value: number): string {
  return new Intl.NumberFormat("id-ID").format(value);
}

/**
 * Menggabungkan kuantitas dan satuan menjadi teks QTY.
 */
function formatQtyLabel(quantity: number, unit: string): string {
  const amount = formatQuantity(quantity);
  const satuan = unit.trim();
  return satuan ? `${amount} ${satuan}` : amount;
}

/**
 * Menentukan satuan grand total bila seluruh baris memakai satuan yang sama.
 */
function resolveGrandTotalUnit(
  lines: SuratJalanPrintDocument["lines"]
): string {
  const units = [
    ...new Set(lines.map((line) => line.satuan_kuantitas.trim()).filter(Boolean)),
  ];
  return units.length === 1 ? units[0] : "";
}

/**
 * Mengubah Nomor PO menjadi nama file cetak yang aman.
 */
function toPrintFileName(nomorPo: string): string {
  const fileName = nomorPo.trim().replace(/[\\/:*?"<>|]/g, "_");
  return fileName || "Surat-Jalan";
}

/**
 * Delapan baris titik sebagai pemisah kop dan detail penerima.
 */
function DotSeparatorRows() {
  return (
    <div className="my-4 flex flex-col gap-1.5" aria-hidden="true">
      {Array.from({ length: 4 }, (_, index) => (
        <div
          key={index}
          className="border-b border-dotted border-blue-800"
        />
      ))}
    </div>
  );
}

/**
 * Ikon logo sementara sampai asset resmi tersedia.
 */
function DefaultLogo() {
  return (
    <div
      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-blue-800 text-blue-800"
      aria-hidden="true"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-10 w-10"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"
        />
      </svg>
    </div>
  );
}

/**
 * Tampilan pratinjau Surat Jalan yang muncul di depan layar dan siap dicetak.
 */
export default function SuratJalanPrintPreview({
  document: printDocument,
  onClose,
}: SuratJalanPrintPreviewProps) {
  const grandTotal = printDocument.lines.reduce(
    (total, line) => total + line.kuantitas_beli,
    0
  );
  const grandTotalUnit = resolveGrandTotalUnit(printDocument.lines);

  /**
   * Membuka dialog cetak browser dengan nama file sesuai Nomor PO.
   */
  function handlePrint() {
    const previousTitle = document.title;
    document.title = toPrintFileName(printDocument.nomor_po);

    /**
     * Mengembalikan judul halaman setelah dialog cetak ditutup.
     */
    function restoreTitle() {
      document.title = previousTitle;
      window.removeEventListener("afterprint", restoreTitle);
    }

    window.addEventListener("afterprint", restoreTitle);
    window.print();
  }

  return (
    <div className="surat-jalan-print-backdrop fixed inset-0 z-[70] overflow-y-auto bg-slate-900/50 px-4 py-6">
      <article className="surat-jalan-print-root mx-auto w-full max-w-4xl bg-white px-6 py-8 text-blue-950 shadow-2xl sm:px-10">
        <header className="grid grid-cols-[auto_1fr_auto] items-start gap-4">
          <DefaultLogo />
          <div className="text-center">
            <h1 className="text-xl font-bold uppercase tracking-wide sm:text-2xl">
              {printDocument.nama_toko || "-"}
            </h1>
            {printDocument.keterangan_toko && (
              <p className="mt-1 text-sm">{printDocument.keterangan_toko}</p>
            )}
            <p className="mt-1 text-sm">{printDocument.alamat_toko || "-"}</p>
            <p className="mt-1 text-sm font-medium">
              Telp. {printDocument.nomor_whatsapp?.trim() || "-"}
            </p>
          </div>
          <div className="hidden w-20 sm:block" aria-hidden="true" />
        </header>

        <DotSeparatorRows />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-semibold">Kepada Yth :</span>{" "}
              {printDocument.cust_name.toUpperCase() || "-"}
            </p>
            <p>
              <span className="font-semibold">Nomor PO :</span>{" "}
              {printDocument.nomor_po || "-"}
            </p>
            <p>
              <span className="font-semibold">Pengiriman :</span>{" "}
              {printDocument.pengiriman?.trim() || "-"}
            </p>
          </div>
          <div className="space-y-1 text-sm sm:text-right">
            <p>
              <span className="font-semibold">Tanggal :</span>{" "}
              {formatPrintDate(printDocument.tanggal_sj)}
            </p>
            <p>
              <span className="font-semibold">No SJ :</span>{" "}
              {printDocument.nomor_sj || "-"}
            </p>
          </div>
        </div>

        <h2 className="mt-6 text-center text-lg font-bold tracking-[0.2em]">
          SURAT JALAN
        </h2>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-blue-50">
                <th className="w-12 border border-blue-800 px-2 py-2 text-center">
                  No.
                </th>
                <th className="border border-blue-800 px-2 py-2 text-center">
                  Nama Barang
                </th>
                <th className="w-28 border border-blue-800 px-2 py-2 text-center">
                  QTY
                </th>
                <th className="w-40 border border-blue-800 px-2 py-2 text-center">
                  Catatan
                </th>
              </tr>
            </thead>
            <tbody>
              {printDocument.lines.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="border border-blue-800 px-2 py-4 text-center text-slate-500"
                  >
                    Tidak ada barang pada PO ini.
                  </td>
                </tr>
              ) : (
                printDocument.lines.map((line, index) => (
                  <tr key={`${line.nama_barang}-${index}`}>
                    <td className="border border-blue-800 px-2 py-1.5 text-center">
                      {index + 1}
                    </td>
                    <td className="border border-blue-800 px-2 py-1.5">
                      {formatSuratJalanProductLabel(
                        printDocument.front_code,
                        line.nama_barang,
                        printDocument.back_code
                      )}
                    </td>
                    <td className="border border-blue-800 px-2 py-1.5 text-center">
                      {formatQtyLabel(line.kuantitas_beli, line.satuan_kuantitas)}
                    </td>
                    <td className="border border-blue-800 px-2 py-1.5 text-center">
                      {line.keterangan?.trim() ?? ""}
                    </td>
                  </tr>
                ))
              )}
              <tr className="font-bold">
                <td
                  colSpan={2}
                  className="border border-blue-800 px-2 py-2 text-center"
                >
                  GRAND TOTAL
                </td>
                <td className="border border-blue-800 px-2 py-2 text-center">
                  {formatQtyLabel(grandTotal, grandTotalUnit)}
                </td>
                <td className="border border-blue-800 px-2 py-2" />
              </tr>
            </tbody>
          </table>
        </div>

        <footer className="mt-8 grid grid-cols-2 items-end text-sm">
          <p className="font-semibold">Hormat Kami,</p>
          <p className="text-center font-semibold">Penerima,</p>
          <div className="col-span-2 h-24" aria-hidden="true" />
          <p className="font-semibold">{printDocument.nama_toko || "-"}</p>
          <p className="text-center">( ____________________ )</p>
          <p className="mt-1">{printDocument.nama_pemilik || "-"}</p>
          <p className="mt-1 text-center">Nama Jelas dan Stempel</p>
        </footer>
      </article>

      <div className="surat-jalan-no-print mx-auto mt-4 flex w-full max-w-4xl justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl border border-white/40 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          Tutup
        </button>
        <button
          type="button"
          onClick={handlePrint}
          className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Print
        </button>
      </div>
    </div>
  );
}
