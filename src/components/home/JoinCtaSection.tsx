"use client";

import Link from "next/link";
import { SiteContainer } from "@/components/layout/SiteContainer";
import { NdopFabricDecor } from "@/components/ui/NdopFabricDecor";
import { useLocale } from "@/context/LocaleContext";

/** Témoignage / social proof pill */
function SocialProofBar() {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
      <div className="inline-flex items-center gap-2 rounded-md border border-ink/10 bg-paper/70 px-3 py-2 text-xs font-semibold text-ink-soft dark:border-white/10 dark:bg-paper-3/70">
        <span className="text-sm font-bold text-ink">120+</span>
        membres actifs
      </div>

      <div className="inline-flex items-center gap-2 rounded-md border border-gi/25 bg-gi/8 px-3 py-2 text-xs font-semibold text-gi-deep dark:text-gi">
        <span className="h-1.5 w-1.5 rounded-full bg-gi-deep dark:bg-gi" aria-hidden />
        Communauté reconnue · ENSPY Yaoundé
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

          {/* Statut des inscriptions */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-orange/30 bg-orange/10 px-4 py-2 text-xs font-bold uppercase tracking-wide text-orange-deep dark:text-orange">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-deep dark:bg-orange" aria-hidden />
            Campagne d&apos;adhésion · Année académique 2026–2027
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
              "Stages en entreprise",
              "Prépa concours ENSPY",
              "Réseau & entraide",
            ].map((label) => (
              <div
                key={label}
                className="flex items-center justify-center rounded-lg border border-ink/10 dark:border-white/10 bg-paper/60 dark:bg-paper-3/80 px-4 py-3 text-sm font-semibold text-ink"
              >
                {label}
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
            Adhésion gratuite · Informations personnelles protégées · Résiliation possible à tout moment
          </p>
        </div>
      </SiteContainer>
    </NdopFabricDecor>
  );
}
