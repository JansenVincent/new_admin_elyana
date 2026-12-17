import { NextResponse } from "next/server";
import { suratJalanRepository } from "@/infrastructure/repositories/SupabaseSuratJalanRepository";

/**
 * Mengambil dokumen cetak Surat Jalan berdasarkan po_id.
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const poId = searchParams.get("poId")?.trim() ?? "";

    if (!poId) {
      return NextResponse.json(
        { success: false, error: "Nomor PO wajib dipilih" },
        { status: 400 }
      );
    }

    const result = await suratJalanRepository.getPrintDocument(poId);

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
