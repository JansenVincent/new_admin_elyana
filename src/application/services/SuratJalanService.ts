import type {
  GetSuratJalanOptionsResult,
  GetSuratJalanPrintResult,
  ListSuratJalanPoResult,
  SaveSuratJalanInput,
  SaveSuratJalanResult,
  ValidateSuratJalanHargaInput,
  ValidateSuratJalanHargaResult,
} from "@/domain/entities/SuratJalan";

/**
 * Service Surat Jalan client-side yang memanggil API route server-side.
 */
export class SuratJalanService {
  /**
   * Mengambil opsi dropdown dan product untuk form Surat Jalan.
   */
  async getFormOptions(): Promise<GetSuratJalanOptionsResult> {
    const response = await fetch("/api/surat-jalan/options");
    return (await response.json()) as GetSuratJalanOptionsResult;
  }

  /**
   * Mengambil daftar Nomor PO terurut menaik untuk halaman Print.
   */
  async listPurchaseOrders(): Promise<ListSuratJalanPoResult> {
    const response = await fetch("/api/surat-jalan/purchase-orders");
    return (await response.json()) as ListSuratJalanPoResult;
  }

  /**
   * Mengambil dokumen cetak Surat Jalan untuk Nomor PO yang dipilih.
   */
  async getPrintDocument(poId: string): Promise<GetSuratJalanPrintResult> {
    const searchParams = new URLSearchParams({ poId });
    const response = await fetch(
      `/api/surat-jalan/print?${searchParams.toString()}`
    );
    return (await response.json()) as GetSuratJalanPrintResult;
  }

  /**
   * Menyimpan data Surat Jalan melalui API server-side.
   */
  async saveSuratJalan(input: SaveSuratJalanInput): Promise<SaveSuratJalanResult> {
    const response = await fetch("/api/surat-jalan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    return (await response.json()) as SaveSuratJalanResult;
  }

  /**
   * Memvalidasi harga product per customer sebelum lanjut ke ringkasan.
   */
  async validateLineItemHarga(
    input: ValidateSuratJalanHargaInput
  ): Promise<ValidateSuratJalanHargaResult> {
    const response = await fetch("/api/surat-jalan/validate-harga", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    return (await response.json()) as ValidateSuratJalanHargaResult;
  }
}

/** Singleton instance service Surat Jalan client-side. */
export const suratJalanService = new SuratJalanService();
