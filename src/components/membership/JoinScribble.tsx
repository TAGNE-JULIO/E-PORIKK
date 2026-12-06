export function JoinScribble({ className = "absolute right-5 bottom-4 w-14 text-ink/10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 60"
      fill="none"
      aria-hidden
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none h-auto ${className}`}
    >
      <path d="M35 9 10 30l25 21" />
      <path d="M52 55 69 5" />
      <path d="M85 9l25 21-25 21" />
    </svg>
  );
}
