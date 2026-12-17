import { NextResponse } from "next/server";
import { productRepository } from "@/infrastructure/repositories/SupabaseProductRepository";

/**
 * Memeriksa apakah teks barcode sudah tersimpan di Admin_Ely_Product.
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const barcode = searchParams.get("barcode")?.trim() ?? "";

    if (!barcode) {
      return NextResponse.json(
        { success: false, error: "Barcode wajib diisi" },
        { status: 400 }
      );
    }

    const result = await productRepository.isBarcodeTaken(barcode);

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
