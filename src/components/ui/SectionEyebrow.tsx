import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionEyebrowProps = {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark" | "ndop";
};

export function SectionEyebrow({ children, className, tone = "light" }: SectionEyebrowProps) {
  const accent =
    tone === "dark" ? "bg-marker" : tone === "ndop" ? "bg-ndop-cream" : "bg-orange";
  const textClass =
    tone === "dark"
      ? "font-display text-[0.65rem] font-black tracking-[0.32em] text-marker uppercase"
      : tone === "ndop"
        ? "font-display text-[0.65rem] font-black tracking-[0.32em] text-ndop-cream uppercase"
        : "font-hand text-lg text-gi-ink";

  return (
    <div className={cn("mb-4 flex items-center gap-3", className)}>
      <div className={cn("h-px w-10 shrink-0", accent)} aria-hidden />
      <p className={textClass}>{children}</p>
    </div>
  );
}
