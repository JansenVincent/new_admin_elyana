import { NextResponse } from "next/server";
import { suratJalanRepository } from "@/infrastructure/repositories/SupabaseSuratJalanRepository";

/**
 * Mengambil daftar Nomor PO untuk dropdown Print Surat Jalan.
 */
export async function GET() {
  try {
    const result = await suratJalanRepository.listPurchaseOrders();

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
