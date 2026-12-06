export function JoinTitleUnderline({ className = "mt-3 h-3 w-40 text-gi md:w-52" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 12" fill="none" aria-hidden className={className}>
      <path
        d="M3 8.5c26-6 52 2.5 78-1.5s52-6.5 78-2 30 5 58 1"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
