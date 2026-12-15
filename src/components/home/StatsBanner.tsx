"use client";

import { useEffect, useRef, useState } from "react";
import { NdopFabricDecor } from "@/components/ui/NdopFabricDecor";
import { useLocale } from "@/context/LocaleContext";

/** Icônes SVG inline pour chaque statistique */
const statIcons: Record<string, React.ReactNode> = {
  default: (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 3v18h18" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 16l4-4 4 4 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

function getIconForLabel(label: string): React.ReactNode {
  const l = label.toLowerCase();
  if (l.includes("membre") || l.includes("adhérent") || l.includes("alumni")) {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (l.includes("projet") || l.includes("action") || l.includes("initiative")) {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    );
  }
  if (l.includes("bourse") || l.includes("fcfa") || l.includes("don") || l.includes("aid")) {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="8" r="6" />
        <path d="M8.5 14.5 7 22l5-3 5 3-1.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (l.includes("event") || l.includes("événement") || l.includes("année")) {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return statIcons.default;
}

/** Compteur animé à l'intersection */
function CountUp({
  value,
  suffix = "",
  delay = 0,
}: {
  value: string | number;
  suffix?: string;
  delay?: number;
}) {
  const numeric = typeof value === "number" ? value : parseFloat(String(value).replace(/\D/g, "")) || 0;
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let raf: number;
    const duration = 1600;
    const startTime = performance.now() + delay;
    const animate = (now: number) => {
      const elapsed = Math.max(0, now - startTime);
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * numeric));
      if (progress < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [started, numeric, delay]);

  return (
    <span ref={ref}>
      {count.toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}

export function StatsBanner() {
  const { t } = useLocale();

  return (
    <NdopFabricDecor variant="section" className="border-y border-ink/10">
      <div className="grain readable-grain relative py-11 md:py-14">
        <ul className="relative mx-auto flex w-[95%] flex-wrap justify-center gap-x-6 gap-y-8 px-2 sm:justify-between sm:gap-x-10 sm:px-4 lg:px-6">
          {t.stats.map((stat, i) => (
            <li
              key={stat.label}
              className="group flex min-w-[8rem] flex-col items-center gap-3 text-center transition-transform duration-300 hover:-translate-y-1 sm:items-start sm:text-left"
            >
              {/* Icône */}
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-white/25">
                {getIconForLabel(stat.label)}
              </div>

              {/* Chiffre animé */}
              <div>
                <p className="text-on-dark font-display text-[clamp(2.25rem,5.5vw,3.5rem)] leading-none tracking-[-0.04em]">
                  <CountUp value={stat.value} suffix={stat.suffix} delay={i * 120} />
                </p>
                <p className="text-on-dark-muted mt-2 text-sm font-medium md:text-base">
                  {stat.label}
                </p>
              </div>

              {/* Séparateur vertical (sauf dernier) */}
              {i < t.stats.length - 1 && (
                <div
                  className="absolute hidden h-12 w-px bg-white/20 sm:block"
                  style={{ left: `${((i + 1) / t.stats.length) * 100}%` }}
                  aria-hidden
                />
              )}
            </li>
          ))}
        </ul>

        {/* Mention sous les stats */}
        <p className="text-on-dark-muted relative mx-auto mt-8 w-[95%] text-center text-xs opacity-80">
          Bilan d&apos;Activités 2026 &amp; Plan d&apos;Action 2026/2027 · Association E-PORIKK — ENSPY Yaoundé
        </p>
      </div>
    </NdopFabricDecor>
  );
}
