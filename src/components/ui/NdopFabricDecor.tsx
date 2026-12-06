"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { NDOP_FABRIC_CANDIDATES } from "@/lib/ndop";
import { cn } from "@/lib/cn";

type NdopFabricDecorProps = {
  /** Bande horizontale, panneau latéral, fond de section, etc. */
  variant?: "band" | "panel" | "section" | "cta" | "inset";
  className?: string;
  id?: string;
  /** Contenu au-dessus du tissu (overlay déjà appliqué). */
  children?: React.ReactNode;
  /** Image above the fold */
  priority?: boolean;
};

function resolveFabricSrc(): Promise<string | null> {
  return (async () => {
    for (const candidate of NDOP_FABRIC_CANDIDATES) {
      try {
        const res = await fetch(candidate, { method: "HEAD" });
        if (res.ok) return candidate;
      } catch {
        /* next */
      }
    }
    return null;
  })();
}

const variantShell: Record<NonNullable<NdopFabricDecorProps["variant"]>, string> = {
  band: "relative min-h-[5.5rem] overflow-hidden md:min-h-[7rem]",
  panel: "relative min-h-[16rem] overflow-hidden rounded-sm md:min-h-[20rem]",
  section: "relative overflow-hidden",
  cta: "relative overflow-hidden",
  inset: "relative overflow-hidden rounded-sm",
};

const variantOverlay: Record<NonNullable<NdopFabricDecorProps["variant"]>, string> = {
  band: "ndop-fabric-overlay ndop-fabric-overlay--band",
  panel: "ndop-fabric-overlay ndop-fabric-overlay--panel",
  section: "ndop-fabric-overlay ndop-fabric-overlay--section",
  cta: "ndop-fabric-overlay ndop-fabric-overlay--cta",
  inset: "ndop-fabric-overlay ndop-fabric-overlay--inset",
};

/** Tissu ndop en décor pur — pas de texte, pas de section « identité ». */
export function NdopFabricDecor({
  variant = "section",
  className,
  id,
  children,
  priority,
}: NdopFabricDecorProps) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    resolveFabricSrc().then((found) => {
      if (!cancelled) setSrc(found);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div id={id} className={cn(variantShell[variant], "ndop-fabric-shell", className)}>
      <div className="ndop-fabric-fallback absolute inset-0" aria-hidden />
      {src ? (
        <Image
          src={src}
          alt=""
          role="presentation"
          fill
          className="object-cover object-center"
          sizes={
            variant === "band"
              ? "100vw"
              : variant === "panel"
                ? "(max-width: 768px) 100vw, 540px"
                : "100vw"
          }
          priority={priority}
        />
      ) : null}
      <div className={cn("pointer-events-none absolute inset-0", variantOverlay[variant])} aria-hidden />
      {children ? <div className="relative z-[1]">{children}</div> : null}
    </div>
  );
}

/** Fine frise visuelle entre deux sections. */
export function NdopFabricDivider({ className }: { className?: string }) {
  return <NdopFabricDecor variant="band" className={cn("border-y border-ink/10", className)} />;
}
