"use client";

import { useLocale } from "@/context/LocaleContext";

const rotations = [-0.8, 1.2, -1.6, 0.8, -1.1];

export function AchievementsSection() {
  const { t } = useLocale();

  return (
    <div className="text-ink">
      <section className="grain relative bg-[#0a2418] dark:bg-[#050f08] py-16 text-[#f4f8f3] md:py-20">
        <div className="halftone absolute inset-0 text-white/10" aria-hidden />
        <svg
          viewBox="0 0 60 60"
          fill="none"
          aria-hidden
          style={{ rotate: "12deg" }}
          stroke="currentColor"
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute top-8 right-8 hidden h-auto w-8 text-marker/70 sm:block"
        >
          <path d="M30 5c3 16 9 22 25 25-16 3-22 9-25 25-3-16-9-22-25-25 16-3 22-9 25-25Z" />
        </svg>
        <svg
          viewBox="0 0 60 60"
          fill="none"
          aria-hidden
          style={{ rotate: "-14deg" }}
          stroke="currentColor"
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute top-24 right-24 hidden h-auto w-5 text-marker/50 lg:block"
        >
          <path d="M30 5c3 16 9 22 25 25-16 3-22 9-25 25-3-16-9-22-25-25 16-3 22-9 25-25Z" />
        </svg>
        <svg
          viewBox="0 0 60 60"
          fill="none"
          aria-hidden
          stroke="currentColor"
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute bottom-10 left-8 hidden h-auto w-6 text-marker/45 lg:block"
        >
          <path d="M30 5c3 16 9 22 25 25-16 3-22 9-25 25-3-16-9-22-25-25 16-3 22-9 25-25Z" />
        </svg>

        <div className="relative mx-auto w-[95%] lg:px-4">
          <div className="mb-9 flex flex-col gap-1 px-6 text-[#f4f8f3] lg:px-0 [&>p]:text-[#b8e986]">
            <p className="font-hand text-lg md:text-xl">{t.achievements.eyebrow}</p>
            <h2 className="font-display text-[clamp(1.9rem,4.6vw,3rem)] leading-[1.03] tracking-[-0.025em] text-balance">
              {t.achievements.title}
            </h2>
          </div>

          <ul className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
            {t.achievements.items.map((item, i) => (
              <li
                key={item.year}
                className="reveal straighten w-[76vw] shrink-0 snap-start bg-kraft p-5 text-ink shadow-[0_14px_30px_-18px_rgba(20,27,38,0.8)] dark:border dark:border-white/10 sm:w-[46vw] lg:w-auto"
                style={{ rotate: `${rotations[i] ?? (i % 2 ? 1 : -1)}deg` }}
              >
                <p className="font-display text-3xl leading-none tracking-[-0.03em] text-gi-ink">{item.year}</p>
                <h3 className="mt-3 text-lg leading-snug font-bold text-balance">{item.title}</h3>
                <p className="mt-2 text-sm text-pretty text-ink-soft">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
