"use client";

import type { ReactNode } from "react";
import { NdopFabricDecor } from "@/components/ui/NdopFabricDecor";
import { cn } from "@/lib/cn";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
  className?: string;
};

export function PageHero({ eyebrow, title, intro, children, className }: PageHeroProps) {
  return (
    <NdopFabricDecor variant="section" className={cn("text-white", className)}>
      <div className="grain readable-grain relative py-14 md:py-20">
        <div className="relative mx-auto w-[95%] px-2 sm:px-4 lg:px-6">
          {eyebrow ? <p className="font-hand text-xl font-semibold text-marker md:text-2xl">{eyebrow}</p> : null}
          <h1
            className={cn(
              "text-on-dark font-display w-full max-w-5xl text-[clamp(2.125rem,5.5vw,3.625rem)] leading-[1.08] tracking-[-0.03em] text-balance",
              eyebrow ? "mt-3" : "",
            )}
          >
            {title}
          </h1>
          {intro ? (
            <p className="text-on-dark-muted mt-5 w-full max-w-4xl text-pretty text-lg leading-relaxed md:text-xl">{intro}</p>
          ) : null}
          {children}
        </div>
      </div>
    </NdopFabricDecor>
  );
}
