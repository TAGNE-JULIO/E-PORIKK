"use client";

import { JoinStepNav } from "@/components/membership/JoinStepNav";
import { JoinTitleUnderline } from "@/components/membership/JoinTitleUnderline";
import type { ReactNode } from "react";

export function JoinPageShell({
  step,
  title,
  intro,
  children,
}: {
  step: 1 | 2 | 3;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section className="grain relative">
      <div className="grid-paper absolute inset-0 opacity-50" aria-hidden />
      <div className="relative mx-auto w-[95%] max-w-5xl px-4 sm:px-6 pt-12 pb-20 md:pt-16">
        <JoinStepNav step={step} />
        <h1 className="font-display mt-2 text-[clamp(2.25rem,7vw,3.75rem)] leading-[1.02] tracking-[-0.035em] text-balance text-ink">
          {title}
        </h1>
        <JoinTitleUnderline />
        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-pretty text-ink md:text-xl">{intro}</p>
        {children}
      </div>
    </section>
  );
}
