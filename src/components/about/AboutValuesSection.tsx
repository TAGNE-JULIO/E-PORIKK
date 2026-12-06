"use client";

import type { ReactNode } from "react";
import { AboutSectionHeader } from "@/components/about/AboutSectionHeader";
import { useLocale } from "@/context/LocaleContext";

const VALUE_ICONS: ReactNode[] = [
  <svg key="ex" viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M12 3l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17.8 5.8 22.3l2.4-7.4L2 10.4h7.6L12 3z" strokeLinejoin="round" />
  </svg>,
  <svg key="sol" viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M16 11c1.7 0 3-1.3 3-3S17.7 5 16 5s-3 1.3-3 3 1.3 3 3 3zM8 13c1.7 0 3-1.3 3-3S9.7 7 8 7 5 8.3 5 10s1.3 3 3 3zM16 19c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3 1.3 3 3 3zM8 21c1.7 0 3-1.3 3-3s-1.3-3-3-3-3 1.3-3 3 1.3 3 3 3z" />
  </svg>,
  <svg key="cul" viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M4 19V5M4 19h16M8 15V9M12 19V7M16 19v-5" strokeLinecap="round" />
  </svg>,
  <svg key="inn" viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12v2h8v-2a7 7 0 0 0-4-12z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="tra" viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M12 3v18M3 12h18" strokeLinecap="round" />
    <circle cx="12" cy="12" r="9" />
  </svg>,
  <svg key="eng" viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" strokeLinejoin="round" />
  </svg>,
];

export function AboutValuesSection() {
  const { t } = useLocale();
  const v = t.about.valuesBlock;

  return (
    <section id="valeurs" className="section-y border-t border-ink/8 bg-paper-2" aria-labelledby="about-values-title">
      <div className="mx-auto w-[95%] px-2 sm:px-4 lg:px-6">
        <AboutSectionHeader eyebrow={v.sectionLabel} title={v.title} intro={v.subtitle} titleId="about-values-title" />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {v.items.map((item, index) => (
            <li key={item.title} className="about-value-card card-panel flex flex-col p-6 md:p-7">
              <div className="about-value-icon">{VALUE_ICONS[index] ?? VALUE_ICONS[0]}</div>
              <p className="mt-4 text-[0.65rem] font-semibold tracking-[0.18em] text-gi-ink uppercase">{v.badge}</p>
              <h3 className="font-display mt-2 text-xl tracking-[-0.02em] text-ink md:text-2xl">{item.title}</h3>
              <p className="prose-lead mt-3 flex-1 text-sm leading-relaxed md:text-base">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
