/**
 * Logo ilustrasi bertema permintaan maaf untuk halaman error production.
 */
export default function SorryLogo() {
  return (
    <div className="flex flex-col items-center gap-3" aria-hidden="true">
      <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-rose-100 via-orange-50 to-amber-100 shadow-inner">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 120 120"
          className="h-20 w-20"
          role="img"
          aria-label="We are sorry"
        >
          <circle cx="60" cy="60" r="52" fill="#fff7ed" stroke="#fdba74" strokeWidth="3" />
          <circle cx="44" cy="50" r="5" fill="#475569" />
          <circle cx="76" cy="50" r="5" fill="#475569" />
          <path
            d="M42 78c8-10 28-10 36 0"
            fill="none"
            stroke="#475569"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M34 34c-6 8-8 18-4 26M86 34c6 8 8 18 4 26"
            fill="none"
            stroke="#fb923c"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute -bottom-1 rounded-full bg-white px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-rose-500 shadow-sm ring-1 ring-rose-100">
          Sorry
        </span>
      </div>
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-400/90">
        We are sorry
      </p>
    </div>
  );
}
