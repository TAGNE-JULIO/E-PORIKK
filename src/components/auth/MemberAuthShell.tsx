"use client";

import type { ReactNode } from "react";
import { SiteContainer } from "@/components/layout/SiteContainer";

type MemberAuthShellProps = {
  titleLead: string;
  titleTrail: string;
  intro: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function MemberAuthShell({ titleLead, titleTrail, intro, children, footer }: MemberAuthShellProps) {
  return (
    <section className="section-y-tight grain relative overflow-hidden bg-paper-2">
      <div className="grid-paper absolute inset-0 opacity-25" aria-hidden />
      <SiteContainer narrow className="relative">
        <h1 className="font-display text-[clamp(2rem,5.5vw,3.25rem)] leading-tight tracking-[-0.02em] text-ink">
          <span className="surligne">{titleLead}</span>
          {titleTrail}
        </h1>
        <p className="prose-lead mt-4 max-w-xl">{intro}</p>

        <div className="readable-panel card-panel mt-10 max-w-xl p-8 sm:mt-12 sm:p-10">{children}</div>

        {footer ? (
          <div className="relative mt-8 max-w-xl text-base text-ink-soft sm:mt-10">{footer}</div>
        ) : null}
      </SiteContainer>
    </section>
  );
}
