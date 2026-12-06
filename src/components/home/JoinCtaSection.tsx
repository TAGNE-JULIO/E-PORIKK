"use client";

import Link from "next/link";
import { SiteContainer } from "@/components/layout/SiteContainer";
import { NdopFabricDecor } from "@/components/ui/NdopFabricDecor";
import { useLocale } from "@/context/LocaleContext";

/** Témoignage / social proof pill */
function SocialProofBar() {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-center gap-4">
      {/* Avatars empilés */}
      <div className="flex items-center gap-3">
        <div className="flex -space-x-2" suppressHydrationWarning>
          {["N", "F", "T", "M", "K"].map((l) => (
            <div
              key={l}
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-paper-2 bg-gradient-to-b from-gi to-gi-deep font-display text-xs font-bold text-white shadow-sm"
            >
              {l}
            </div>
          ))}
        </div>
        <p className="text-sm font-medium text-ink-soft">
          <span className="font-bold text-ink">120+ membres</span> nous ont déjà rejoints
        </p>
      </div>

      {/* Séparateur */}
      <span className="hidden h-5 w-px bg-ink/15 dark:bg-white/15 sm:block" aria-hidden />

      {/* Badge note */}
      <div className="inline-flex items-center gap-1.5 rounded-full border border-gi/30 bg-gi/10 px-3 py-1 text-xs font-semibold text-gi-deep dark:text-gi">
        <svg className="h-3.5 w-3.5 fill-gi-deep dark:fill-gi" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
        Association de référence · ENSPY Yaoundé
      </div>
    </div>
  );
}

export function JoinCtaSection() {
  const { t } = useLocale();

  return (
    <NdopFabricDecor variant="cta" id="rejoindre" className="scroll-mt-24">
      <SiteContainer wide className="relative py-14 md:py-20">
        <div className="readable-panel mx-auto w-full max-w-5xl rounded-2xl px-6 py-12 text-center md:px-14 md:py-16">

          {/* Badge urgence */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/10 px-4 py-1.5 text-xs font-bold text-orange-deep dark:text-orange">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
            </span>
            Inscriptions ouvertes · Année 2025–2026
          </div>

          {/* Social proof */}
          <SocialProofBar />

          {/* Titre principal */}
          <h2 className="heading-display text-ink">{t.cta.title}</h2>
          <p className="prose-lead mx-auto mt-5 max-w-[58ch] text-ink">
            {t.cta.text}
          </p>

          {/* Avantages clés */}
          <div className="mx-auto mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: "🎓", label: "Bourses d'excellence" },
              { icon: "🤝", label: "Réseau professionnel" },
              { icon: "🌍", label: "Projets de développement" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 rounded-xl border border-ink/10 dark:border-white/10 bg-paper/60 dark:bg-paper-3/80 px-4 py-3 text-sm font-medium text-ink"
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="/rejoindre" className="btn-primary w-full sm:w-auto text-base px-8 py-3.5 shadow-lg">
              {t.cta.join}
            </Link>

            <Link
              href="/contact"
              className="btn-secondary w-full sm:w-auto text-base px-6 py-3.5"
            >
              Contacter le secrétariat
            </Link>

            <a
              href="mailto:contact@eporikk.org"
              className="link-accent w-full text-center text-sm font-semibold sm:w-auto"
            >
              {t.cta.write}
            </a>
          </div>

          {/* Garantie */}
          <p className="mt-8 text-xs text-ink-soft">
            🔒 Adhésion gratuite · Données personnelles protégées · Résiliation libre à tout moment
          </p>
        </div>
      </SiteContainer>
    </NdopFabricDecor>
  );
}
