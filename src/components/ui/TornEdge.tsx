export function TornEdge({ className = "h-2 md:h-4 text-paper-2" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 24"
      preserveAspectRatio="none"
      className={`block w-full ${className}`}
    >
      <path
        d="M0,0 H1440 V12.6 L1440,12.6 L1410,10.9 L1380,7 L1350,12.4 L1320,17.1 L1290,8.7 L1260,15.9 L1230,8.5 L1200,9.7 L1170,13.9 L1140,6.3 L1110,9.1 L1080,4.5 L1050,15.1 L1020,16.5 L990,16.3 L960,16.9 L930,15.1 L900,14.7 L870,4.4 L840,6.2 L810,16 L780,5 L750,17.4 L720,7.1 L690,11.4 L660,13.3 L630,5 L600,15.1 L570,16.1 L540,17.9 L510,14.1 L480,5.1 L450,4.5 L420,9.8 L390,4.9 L360,18.9 L330,6.9 L300,7.1 L270,19 L240,5.1 L210,17.7 L180,17 L150,11.9 L120,14.1 L90,18.8 L60,12.1 L30,8.5 L0,13 Z"
        fill="currentColor"
      />
    </svg>
  );
}
