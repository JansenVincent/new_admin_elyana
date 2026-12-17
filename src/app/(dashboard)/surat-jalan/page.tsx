import { redirect } from "next/navigation";

/**
 * Mengarahkan /surat-jalan ke sub-menu Create.
 */
export default function SuratJalanPage() {
  redirect("/surat-jalan/create");
}
