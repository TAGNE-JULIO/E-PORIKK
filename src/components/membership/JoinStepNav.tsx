"use client";

import { useLocale } from "@/context/LocaleContext";

export function JoinStepNav({ step }: { step: 1 | 2 | 3 }) {
  const { t } = useLocale();
  const items = [
    { n: 1, label: t.membership.step1Short },
    { n: 2, label: t.membership.step2Short },
    { n: 3, label: t.membership.step3Short },
  ] as const;

  return (
    <ol
      className="font-display flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-semibold sm:text-lg"
      aria-label={t.membership.stepsLabel}
    >
      {items.map(({ n, label }, i) => (
        <li key={n} className="flex items-center gap-3">
          {i > 0 ? <span aria-hidden className="font-normal text-ink/35">·</span> : null}
          <span
            className={
              step === n
                ? "text-gi-ink"
                : step > n
                  ? "text-ink"
                  : "text-ink/45"
            }
          >
            {step === n ? label : n}
          </span>
        </li>
      ))}
    </ol>
  );
}
