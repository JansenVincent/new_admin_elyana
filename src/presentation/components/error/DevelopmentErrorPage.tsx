"use client";

interface DevelopmentErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Halaman error teknis untuk environment development (debugging).
 */
export default function DevelopmentErrorPage({
  error,
  reset,
}: DevelopmentErrorPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-3xl rounded-2xl border border-red-200 bg-white p-6 shadow-lg sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-red-500">
          Development Error
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          {error.name}: {error.message}
        </h1>
        {error.digest ? (
          <p className="mt-2 text-sm text-slate-500">Digest: {error.digest}</p>
        ) : null}
        <pre className="mt-4 max-h-72 overflow-auto rounded-xl bg-slate-900 p-4 text-left text-xs leading-relaxed text-red-200">
          {error.stack ?? "Stack trace tidak tersedia."}
        </pre>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Coba Lagi
        </button>
      </div>
    </main>
  );
}
