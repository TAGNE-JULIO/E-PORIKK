"use client";

import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useLocale } from "@/context/LocaleContext";

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gi">
      <path
        fill="currentColor"
        d="M6.173 11.414 3.05 8.293l1.414-1.414 1.707 1.707 4.95-4.95 1.414 1.414-6.364 6.364z"
      />
    </svg>
  );
}

export function MembershipOverviewSection() {
  const { t } = useLocale();
  const m = t.membership.overview;

  return (
    <section className="border-b border-ink/8 bg-paper">
      <div className="mx-auto w-[95%] px-2 sm:px-4 lg:px-6 py-14 md:py-16">
        <div className="mx-auto w-full max-w-5xl text-center">
          <SectionEyebrow className="justify-center">{t.brand}</SectionEyebrow>
          <h2 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] tracking-[-0.02em] text-gi-deep dark:text-gi">{m.title}</h2>
          <p className="prose-lead mt-4">{m.intro}</p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {m.types.map((type) => (
            <article key={type.id} className="card-panel p-6 md:p-8">
              <p className="font-display text-xs font-semibold tracking-[0.2em] text-orange uppercase">{type.label}</p>
              <h3 className="font-display mt-2 text-2xl text-ink">{type.title}</h3>
              <p className="prose-lead mt-3 text-sm md:text-base">{type.description}</p>
              <p className="mt-4 rounded-xl border border-gi/20 bg-kraft/40 px-4 py-3 text-sm font-medium text-gi-deep dark:text-gi">
                {type.whatsappGroup}
              </p>
            </article>
          ))}
        </div>

        <div className="card-panel mt-8 p-6 md:p-8">
          <h3 className="font-display text-xl text-gi-deep dark:text-gi md:text-2xl">{m.benefitsTitle}</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {m.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3 text-sm leading-relaxed text-ink-soft md:text-base">
                <CheckIcon />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
