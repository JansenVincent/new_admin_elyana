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
 * Kontrak repository untuk operasi Surat Jalan.
 */
export interface SuratJalanRepository {
  /**
   * Mengambil opsi dropdown dan daftar product untuk form Surat Jalan.
   */
  getFormOptions(): Promise<GetSuratJalanOptionsResult>;

  /**
   * Mengambil daftar Nomor PO terurut menaik untuk halaman Print.
   */
  listPurchaseOrders(): Promise<ListSuratJalanPoResult>;

  /**
   * Mengambil data dokumen cetak Surat Jalan berdasarkan po_id.
   */
  getPrintDocument(poId: string): Promise<GetSuratJalanPrintResult>;

  /**
   * Menyimpan data PO, Surat Jalan, detail penjualan, dan histori keluar.
   */
  saveSuratJalan(input: SaveSuratJalanInput): Promise<SaveSuratJalanResult>;

  /**
   * Memvalidasi harga dan mata uang setiap product untuk customer terpilih.
   */
  validateLineItemHarga(
    input: ValidateSuratJalanHargaInput
  ): Promise<ValidateSuratJalanHargaResult>;
}
