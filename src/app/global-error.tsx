"use client";

import { useEffect } from "react";
import DevelopmentErrorPage from "@/presentation/components/error/DevelopmentErrorPage";
import ProductionErrorPage from "@/presentation/components/error/ProductionErrorPage";
import "./globals.css";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Error boundary root layout — menangkap error fatal di seluruh aplikasi.
 */
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="id">
      <body>
        {process.env.NODE_ENV === "production" ? (
          <ProductionErrorPage />
        ) : (
          <DevelopmentErrorPage error={error} reset={reset} />
        )}
      </body>
    </html>
  );
}
