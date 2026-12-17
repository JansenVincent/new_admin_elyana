import { Suspense } from "react";
import SuratJalanPrintForm from "@/presentation/components/surat-jalan/SuratJalanPrintForm";

/**
 * Halaman Print Surat Jalan untuk memilih Nomor PO.
 */
export default function SuratJalanPrintPage() {
  return (
    <Suspense fallback={null}>
      <SuratJalanPrintForm />
    </Suspense>
  );
}
