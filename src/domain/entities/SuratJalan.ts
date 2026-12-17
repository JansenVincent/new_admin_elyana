/** Opsi customer aktif untuk form Surat Jalan. */
export interface SuratJalanCustomerOption {
  cust_id: string;
  cust_name: string;
  front_code: string;
  back_code: string;
}

/** Opsi toko untuk form Surat Jalan. */
export interface SuratJalanTokoOption {
  toko_id: string;
  nama_toko: string;
  keterangan_toko: string | null;
  alamat_toko: string;
}

/** Opsi pemilik untuk form Surat Jalan. */
export interface SuratJalanPemilikOption {
  pemilik_id: string;
  nama_pemilik: string;
  nomor_whatsapp: string | null;
}

/** Product tersedia untuk form Surat Jalan step Detail Barang. */
export interface SuratJalanProductOption {
  product_id: string;
  nama_barang: string;
  barcode: string;
  kuantitas: number;
  satuan_kuantitas: string;
  keterangan: string | null;
}

/** Baris product yang dipilih pada step Detail Barang. */
export interface SuratJalanLineItem {
  rowKey: string;
  product_id: string;
  nama_barang: string;
  kuantitas_beli: number;
  satuan_kuantitas: string;
  keterangan: string | null;
}

/** Hasil pengambilan opsi dropdown Surat Jalan. */
export interface GetSuratJalanOptionsResult {
  success: boolean;
  customers?: SuratJalanCustomerOption[];
  tokos?: SuratJalanTokoOption[];
  pemiliks?: SuratJalanPemilikOption[];
  products?: SuratJalanProductOption[];
  error?: string;
}

/** Input penyimpanan Surat Jalan dari form. */
export interface SaveSuratJalanInput {
  nomorPo: string;
  pengiriman: string;
  tanggalSj: string;
  nomorSj: string;
  custId: string;
  tokoId: string;
  pemilikId: string;
  lineItems: Array<{
    productId: string;
    kuantitasBeli: number;
  }>;
  username: string;
  name: string;
}

/** Hasil penyimpanan Surat Jalan. */
export interface SaveSuratJalanResult {
  success: boolean;
  po_id?: string;
  sj_id?: string;
  error?: string;
}

/** Input validasi harga product per customer pada step 2. */
export interface ValidateSuratJalanHargaInput {
  custId: string;
  lineItems: Array<{
    productId: string;
    namaBarang: string;
  }>;
}

/** Nomor PO yang dapat dipilih pada halaman Print Surat Jalan. */
export interface SuratJalanPoOption {
  po_id: string;
  nomor_po: string;
}

/** Hasil pengambilan daftar Nomor PO. */
export interface ListSuratJalanPoResult {
  success: boolean;
  purchaseOrders?: SuratJalanPoOption[];
  error?: string;
}

/** Satu baris barang pada dokumen cetak Surat Jalan. */
export interface SuratJalanPrintLine {
  nama_barang: string;
  kuantitas_beli: number;
  satuan_kuantitas: string;
  keterangan: string | null;
}

/** Dokumen cetak Surat Jalan untuk satu Nomor PO. */
export interface SuratJalanPrintDocument {
  nama_toko: string;
  keterangan_toko: string | null;
  alamat_toko: string;
  nomor_whatsapp: string | null;
  nama_pemilik: string;
  cust_name: string;
  front_code: string;
  back_code: string;
  nomor_po: string;
  pengiriman: string | null;
  tanggal_sj: string | null;
  nomor_sj: string | null;
  lines: SuratJalanPrintLine[];
}

/** Hasil pengambilan dokumen cetak Surat Jalan. */
export interface GetSuratJalanPrintResult {
  success: boolean;
  document?: SuratJalanPrintDocument;
  error?: string;
}

/** Hasil validasi harga product per customer. */
export interface ValidateSuratJalanHargaResult {
  success: boolean;
  isValid?: boolean;
  missingProductNames?: string[];
  error?: string;
}
