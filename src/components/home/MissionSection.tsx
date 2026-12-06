"use client";

import Link from "next/link";
import { useLocale } from "@/context/LocaleContext";

const valueStyles = [
  { bg: "bg-paper-2 text-ink", line: "text-current opacity-60", rotate: "-1.6deg", span: "sm:col-span-2 lg:col-span-1" },
  { bg: "bg-marker text-[#0a2418] dark:bg-gi-deep dark:text-white", line: "text-[#053515] dark:text-[#b8e986]", rotate: "1.1deg", span: "lg:-mt-4" },
  { bg: "bg-riso text-[#0a2418] dark:text-[#07120a]", line: "text-current opacity-60", rotate: "-0.7deg", span: "lg:mt-10" },
] as const;

function ValueUnderline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 12" fill="none" aria-hidden className={`mt-2 h-3 w-28 ${className ?? ""}`}>
      <path
        d="M3 8.5c26-6 52 2.5 78-1.5s52-6.5 78-2 30 5 58 1"
        stroke="currentColor"
        strokeWidth={3.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MissionSection() {
  const { t } = useLocale();

  return (
    <section className="mx-auto w-[95%] px-4 sm:px-6 py-16 md:py-24">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="flex flex-col gap-1">
            <p className="font-hand text-lg text-ink-soft md:text-xl">{t.mission.eyebrow}</p>
            <h2 className="font-display text-[clamp(1.9rem,4.6vw,3rem)] leading-[1.03] tracking-[-0.025em] text-balance">
              {t.mission.title}
            </h2>
          </div>
          <svg
            viewBox="0 0 120 90"
            fill="none"
            aria-hidden
            stroke="currentColor"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none mt-8 hidden h-auto w-24 text-gi/45 lg:block"
          >
            <path d="M42 7c-16 2-8 30-25 37 17 7 9 35 25 37" />
            <path d="M78 7c16 2 8 30 25 37-17 7-9 35-25 37" />
          </svg>
        </div>
        <div className="lg:col-span-7">
          <p className="max-w-[65ch] text-lg text-pretty md:text-xl">{t.mission.text}</p>
          <Link
            href="/a-propos"
            className="font-display mt-7 inline-block border-2 border-ink px-5 py-2.5 text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-riso motion-reduce:transition-none"
          >
            {t.mission.history}
          </Link>
        </div>
      </div>

      <div className="mt-14 md:mt-20">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.mission.values.map((value, i) => {
            const style = valueStyles[i] ?? valueStyles[0];
            return (
              <li
                key={value.title}
                className={`sheet straighten reveal relative p-6 md:p-8 ${style.bg} ${style.span}`}
                style={{ rotate: style.rotate }}
              >
                <h3 className="font-display text-2xl tracking-[-0.02em] md:text-3xl">{value.title}</h3>
                <ValueUnderline className={style.line} />
                <p className="mt-3 text-pretty">{value.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
