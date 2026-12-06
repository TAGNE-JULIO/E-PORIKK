import { cn } from "@/lib/cn";

type NdopBandProps = {
  className?: string;
  /** Fine ligne d’accent (couleur ndop uniquement). */
  variant?: "full" | "thin";
  /** Sur fond clair : indigo ; sur fond sombre : crème. */
  tone?: "indigo" | "cream";
};

/** Séparateur élégant — couleur du ndop, sans motif. */
export function NdopBand({ className = "", variant = "thin", tone = "indigo" }: NdopBandProps) {
  const color = tone === "cream" ? "bg-ndop-cream/50" : "bg-ndop-indigo/90";

  return (
    <div
      className={cn("w-full", color, variant === "full" ? "h-1" : "h-px", className)}
      aria-hidden
    />
  );
}
