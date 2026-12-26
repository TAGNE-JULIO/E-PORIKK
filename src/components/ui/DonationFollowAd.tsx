"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const STORAGE_KEY = "eporikk-donate-ad-dismissed";

export function DonationFollowAd() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const dismissed = sessionStorage.getItem(STORAGE_KEY) === "1";
    setOpen(!dismissed);
  }, []);

  if (!open) return null;
  if (pathname?.startsWith("/nous-soutenir")) return null;

  const dismiss = () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setOpen(false);
  };

  return (
    <aside
      className="donate-follow-ad pointer-events-none fixed z-[35] max-w-[min(16.5rem,calc(100vw-1.5rem))]"
      aria-label="Publicité : faire un don"
    >
      <div className="pointer-events-auto relative overflow-hidden rounded-2xl border border-white/20 bg-[#0b4a28] p-3.5 text-white shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)]">
        <span className="donate-follow-pulse absolute inset-0 rounded-2xl" aria-hidden />
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-1.5 top-1.5 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-sm leading-none hover:bg-white/25"
          aria-label="Fermer la publicité de don"
        >
          ×
        </button>
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#b8e986]">Solidarité</p>
        <p className="mt-1 pr-5 font-display text-sm font-bold leading-snug">
          Un don change une bourse.
        </p>
        <p className="mt-1 text-[11px] leading-relaxed text-white/80">
          Soutenez les étudiants du Koung-Khi. Mobile Money, EU et cartes.
        </p>
        <Link
          href="/nous-soutenir"
          className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-orange px-3 py-2 text-xs font-bold text-[#0a2418] transition hover:bg-orange-deep hover:text-white"
        >
          Faire un don
        </Link>
      </div>
    </aside>
  );
}
