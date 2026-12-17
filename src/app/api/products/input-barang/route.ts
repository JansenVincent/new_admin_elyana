import { NextResponse } from "next/server";
import type { ProductJenis } from "@/domain/entities/InputBarang";
import { productRepository } from "@/infrastructure/repositories/SupabaseProductRepository";
import { VALID_PRODUCT_JENIS } from "@/application/services/ProductService";
import { getTodayWibDateInputValue } from "@/shared/utils/timestamp";

/**
 * Endpoint server-side untuk menyimpan data Input Barang secara serial.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      namaBarang?: string;
      jenis?: ProductJenis;
      jumlahBarang?: number;
      satuanBarang?: string;
      tanggalMasuk?: string;
      keteranganBarang?: string;
      username?: string;
      name?: string;
      barcode?: string;
      priceRows?: Array<{ cust_id: string; currency: string; harga: number }>;
    };

    const namaBarang = String(body.namaBarang ?? "").trim();
    const jenis = String(body.jenis ?? "") as ProductJenis;
    const jumlahBarang = Number(body.jumlahBarang);
    const satuanBarang = String(body.satuanBarang ?? "").trim();
    const tanggalMasuk = String(body.tanggalMasuk ?? "");
    const keteranganBarang = String(body.keteranganBarang ?? "").trim();
    const username = String(body.username ?? "").trim();
    const name = String(body.name ?? "").trim();
    const barcode = String(body.barcode ?? "").trim();
    const priceRowsRaw = body.priceRows;

    if (
      !namaBarang ||
      !VALID_PRODUCT_JENIS.includes(jenis) ||
      !Number.isInteger(jumlahBarang) ||
      jumlahBarang <= 0 ||
      !satuanBarang ||
      satuanBarang.length > 50 ||
      !tanggalMasuk ||
      tanggalMasuk > getTodayWibDateInputValue() ||
      !keteranganBarang ||
      !username ||
      !name ||
      !barcode
    ) {
      return NextResponse.json(
        { success: false, error: "Data form tidak valid" },
        { status: 400 }
      );
    }

    const priceRows = Array.isArray(priceRowsRaw) ? priceRowsRaw : [];

    if (
      !Array.isArray(priceRows) ||
      priceRows.length === 0 ||
      priceRows.some(
        (row) =>
          !row.cust_id ||
          !row.currency ||
          typeof row.harga !== "number" ||
          row.harga <= 0
      )
    ) {
      return NextResponse.json(
        { success: false, error: "Minimal satu baris harga customer wajib diisi" },
        { status: 400 }
      );
    }

    const result = await productRepository.saveInputBarang({
      namaBarang,
      jenis,
      jumlahBarang,
      satuanBarang,
      tanggalMasuk,
      keteranganBarang,
      priceRows,
      barcode,
      username,
      name,
    });

    if (!result.success) {
      return NextResponse.json(result, { status: 500 });
    }

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { success: false, error: "Terjadi kesalahan tidak terduga" },
      { status: 500 }
    );
  }
}
