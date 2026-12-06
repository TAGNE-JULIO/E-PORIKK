"use client";

import Link from "next/link";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useLocale } from "@/context/LocaleContext";

/** Icônes SVG pour chaque valeur selon son titre */
function ValueIcon({ title }: { title: string }) {
  const t = title.toLowerCase();
  if (t.includes("excel") || t.includes("rigueur") || t.includes("qualité")) {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="8" r="6" />
        <path d="M8.5 14.5 7 22l5-3 5 3-1.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (t.includes("solid") || t.includes("entraide") || t.includes("fratern")) {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (t.includes("innov") || t.includes("créativ") || t.includes("technol")) {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (t.includes("leader") || t.includes("engag") || t.includes("service")) {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (t.includes("cultur") || t.includes("identit") || t.includes("patri")) {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 22V12h6v10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  // Défaut
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HomeValuesSection() {
  const { t } = useLocale();
  const v = t.about.valuesBlock;

  return (
    <section
      id="valeurs"
      className="section-y border-t border-ink/8 bg-paper"
      aria-labelledby="home-values"
    >
      <div className="mx-auto w-[95%] px-2 sm:px-4 lg:px-6">
        {/* En-tête centré */}
        <div className="mx-auto w-full max-w-5xl text-center">
          <SectionEyebrow className="justify-center">{v.sectionLabel}</SectionEyebrow>
          <h2
            id="home-values"
            className="font-display text-[clamp(1.85rem,4.5vw,2.75rem)] leading-[1.05] tracking-[-0.025em] text-ink"
          >
            {v.title}
          </h2>
          <p className="prose-lead mt-4 mx-auto max-w-2xl">{v.subtitle}</p>
        </div>

        {/* Grille de valeurs */}
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {v.items.map((item, i) => (
            <li
              key={item.title}
              className="card-panel reveal group relative flex flex-col overflow-hidden p-7 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Numéro ordinal en filigrane */}
              <span
                className="pointer-events-none absolute right-5 top-4 select-none font-display text-[5rem] font-black leading-none text-ink/5 dark:text-white/5"
                aria-hidden
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Icône dans un cercle de couleur */}
              <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gi-deep text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-gi">
                <ValueIcon title={item.title} />
              </div>

              {/* Badge valeur */}
              <p className="font-display text-[0.6rem] font-bold tracking-[0.22em] text-orange uppercase">
                {v.badge} · {String(i + 1).padStart(2, "0")}
              </p>

              {/* Titre */}
              <h3 className="font-display mt-2 text-xl tracking-[-0.02em] text-ink md:text-2xl group-hover:text-gi-deep dark:group-hover:text-gi transition-colors">
                {item.title}
              </h3>

              {/* Séparateur */}
              <div className="my-4 h-px w-10 bg-orange transition-all duration-300 group-hover:w-16" aria-hidden />

              {/* Texte */}
              <p className="prose-lead flex-1 text-sm leading-relaxed md:text-base">
                {item.text}
              </p>
            </li>
          ))}
        </ul>

        {/* Lien vers À propos */}
        <div className="mt-12 flex flex-col items-center gap-2 text-center">
          <p className="text-sm text-ink-soft">
            Ces valeurs guident chacune de nos actions et décisions depuis la fondation de l'association.
          </p>
          <Link
            href="/a-propos"
            className="link-accent font-display text-sm font-semibold inline-flex items-center gap-1 mt-1"
          >
            {t.about.story.sectionLabel} · {t.about.leadership.title}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
