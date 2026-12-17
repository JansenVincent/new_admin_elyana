"use client";

import { useEffect } from "react";
import DevelopmentErrorPage from "@/presentation/components/error/DevelopmentErrorPage";
import ProductionErrorPage from "@/presentation/components/error/ProductionErrorPage";

interface AppErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Error boundary route segment — ramah pengguna di production, teknis di development.
 */
export default function AppError({ error, reset }: AppErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  if (process.env.NODE_ENV === "production") {
    return <ProductionErrorPage />;
  }

  return <DevelopmentErrorPage error={error} reset={reset} />;
}
