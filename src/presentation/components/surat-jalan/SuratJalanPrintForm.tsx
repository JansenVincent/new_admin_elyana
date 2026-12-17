"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { suratJalanService } from "@/application/services/SuratJalanService";
import type {
  SuratJalanPoOption,
  SuratJalanPrintDocument,
} from "@/domain/entities/SuratJalan";
import SuratJalanPrintPreview from "@/presentation/components/surat-jalan/SuratJalanPrintPreview";
import CustomSelect from "@/presentation/components/ui/CustomSelect";
import ErrorPopup from "@/presentation/components/ui/ErrorPopup";
import LoadingOverlay from "@/presentation/components/ui/LoadingOverlay";

/**
 * Halaman Print Surat Jalan untuk memilih Nomor PO.
 */
export default function SuratJalanPrintForm() {
  const searchParams = useSearchParams();
  const autoOpenedPoIdRef = useRef("");
  const [purchaseOrders, setPurchaseOrders] = useState<SuratJalanPoOption[]>(
    []
  );
  const [poId, setPoId] = useState("");
  const [printDocument, setPrintDocument] =
    useState<SuratJalanPrintDocument | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingDocument, setIsLoadingDocument] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState(
    "Gagal memuat daftar Nomor PO"
  );

  /**
   * Mengambil Nomor PO dari Admin_Ely_PO.
   */
  const loadPurchaseOrders = useCallback(async () => {
    setIsLoading(true);
    setShowError(false);

    const result = await suratJalanService.listPurchaseOrders();

    setIsLoading(false);

    if (!result.success) {
      setErrorMessage(result.error ?? "Gagal memuat daftar Nomor PO");
      setShowError(true);
      setPurchaseOrders([]);
      return;
    }

    setPurchaseOrders(result.purchaseOrders ?? []);
  }, []);

  useEffect(() => {
    void loadPurchaseOrders();
  }, [loadPurchaseOrders]);

  /**
   * Mengambil dokumen cetak lalu membuka pratinjau.
   */
  const openPrintPreview = useCallback(async (selectedPoId: string) => {
    if (!selectedPoId) {
      return;
    }

    setIsLoadingDocument(true);
    setShowError(false);

    const result = await suratJalanService.getPrintDocument(selectedPoId);

    setIsLoadingDocument(false);

    if (!result.success || !result.document) {
      setErrorMessage(result.error ?? "Gagal memuat Surat Jalan");
      setShowError(true);
      return;
    }

    setPrintDocument(result.document);
  }, []);

  useEffect(() => {
    const requestedPoId = searchParams.get("poId")?.trim() ?? "";

    if (!requestedPoId || isLoading || autoOpenedPoIdRef.current === requestedPoId) {
      return;
    }

    autoOpenedPoIdRef.current = requestedPoId;
    setPoId(requestedPoId);
    void openPrintPreview(requestedPoId);
  }, [isLoading, openPrintPreview, searchParams]);

  /**
   * Membuka pratinjau cetak untuk Nomor PO yang dipilih.
   */
  function handleViewDocument() {
    void openPrintPreview(poId);
  }

  return (
    <>
      <section className="mx-auto max-w-2xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-xl font-semibold text-slate-900">
            Print Surat Jalan
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Pilih Nomor PO yang akan dicetak.
          </p>

          <div className="mt-6">
            <label
              htmlFor="printNomorPo"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Nomor PO
            </label>
            <CustomSelect
              id="printNomorPo"
              value={poId}
              onChange={setPoId}
              placeholder={
                purchaseOrders.length === 0
                  ? "Belum ada Nomor PO"
                  : "Pilih Nomor PO"
              }
              disabled={isLoading || purchaseOrders.length === 0}
              options={purchaseOrders.map((po) => ({
                value: po.po_id,
                label: po.nomor_po,
              }))}
            />
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={handleViewDocument}
              disabled={!poId || isLoadingDocument}
              className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Lihat
            </button>
          </div>
        </div>
      </section>

      {printDocument && (
        <SuratJalanPrintPreview
          document={printDocument}
          onClose={() => setPrintDocument(null)}
        />
      )}

      <ErrorPopup
        visible={showError}
        message={errorMessage}
        onClose={() => setShowError(false)}
      />

      <LoadingOverlay visible={isLoading || isLoadingDocument} />
    </>
  );
}
