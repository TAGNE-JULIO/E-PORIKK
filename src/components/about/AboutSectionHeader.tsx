import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { cn } from "@/lib/cn";

type AboutSectionHeaderProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
  className?: string;
  titleId?: string;
};

export function AboutSectionHeader({
  eyebrow,
  title,
  intro,
  align = "center",
  className,
  titleId,
}: AboutSectionHeaderProps) {
  const centered = align === "center";

  return (
    <header className={cn(centered ? "mx-auto w-full max-w-5xl text-center" : "w-full max-w-5xl", className)}>
      {eyebrow ? <SectionEyebrow className={centered ? "justify-center" : undefined}>{eyebrow}</SectionEyebrow> : null}
      <h2
        id={titleId}
        className={cn(
          "font-display text-[clamp(1.85rem,4.5vw,2.75rem)] leading-[1.05] tracking-[-0.025em] text-balance text-ink",
          eyebrow ? "mt-3" : "",
        )}
      >
        {title}
      </h2>
      {intro ? <p className={cn("prose-lead mt-4", centered && "mx-auto")}>{intro}</p> : null}
    </header>
  );
}
