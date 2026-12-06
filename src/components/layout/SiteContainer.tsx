import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SiteContainerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "footer" | "article";
  narrow?: boolean;
  wide?: boolean;
};

export function SiteContainer({
  children,
  className,
  as: Tag = "div",
  narrow,
  wide,
}: SiteContainerProps) {
  return (
    <Tag
      className={cn(
        "site-container",
        narrow && "site-container--narrow",
        wide && "site-container--wide",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
