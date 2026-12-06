import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type PageSectionTone = "light" | "kraft" | "dark" | "white";

const toneClass: Record<PageSectionTone, string> = {
  light: "bg-paper-2 text-ink",
  kraft: "bg-kraft/35 text-ink",
  dark: "grain relative bg-[#0b4a28] dark:bg-[#0c351e] text-white",
  white: "bg-paper text-ink",
};

type PageSectionProps = {
  id?: string;
  tone?: PageSectionTone;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  compact?: boolean;
};

export function PageSection({
  id,
  tone = "light",
  children,
  className,
  containerClassName,
  compact,
}: PageSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        toneClass[tone],
        compact ? "py-14 md:py-20" : "py-20 md:py-28",
        className,
      )}
    >
      <div className={cn("mx-auto w-[95%] px-2 sm:px-4 lg:px-6", containerClassName)}>{children}</div>
    </section>
  );
}
