"use client";

import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { IconGlobe, IconMail, IconPin } from "@/components/ui/ContactIcons";
import { NdopFabricDivider } from "@/components/ui/NdopFabricDecor";
import { TornEdge } from "@/components/ui/TornEdge";
import { useLocale } from "@/context/LocaleContext";

/** Logos officiels des partenaires */
const partnerLogos = [
  {
    name: "ENSPY",
    title: "École Nationale Supérieure Polytechnique de Yaoundé",
    src: "/partners/logo-enspy.png",
    width: 220,
    height: 70,
  },
  {
    name: "Hello World",
    title: "Partenaire Technologique & Projets",
    src: "/partners/logo-hello-world.png",
    width: 180,
    height: 60,
  },
];

/** Réseaux sociaux institutionnels */
const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/eporikk",
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com/eporikk",
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
];

export function SiteFooter() {
  const { t } = useLocale();

  return (
    <footer className="mt-auto text-ink" suppressHydrationWarning>
      <NdopFabricDivider />

      {/* Zone principale */}
      <section className="grain relative overflow-hidden border-t border-ink/10 bg-paper py-12 md:py-16">
        {/* Grille papier subtile */}
        <div className="grid-paper absolute inset-0 opacity-10" aria-hidden />

        <div className="relative mx-auto w-[95%]">
          <div className="grid gap-10 lg:grid-cols-[360px_1fr] items-center">

            {/* Colonne 1 : Identité & Contact Officiel */}
            <div>
              <div className="card-panel p-6 sm:p-7">
                <BrandLogo variant="footer" />
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  Association des Étudiants Polytechniciens Originaires du Koung-Khi.
                  Excellence académique, solidarité et développement depuis 2015.
                </p>
                <ul className="mt-5 space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-gi-deep dark:text-gi" aria-hidden />
                    <span className="font-medium">ENSPY · B.P. 8390 Yaoundé, Cameroun</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <IconMail className="h-4 w-4 shrink-0 text-gi-deep dark:text-gi" aria-hidden />
                    <a href="mailto:contact@eporikk.org" className="link-accent font-semibold break-all">
                      contact@eporikk.org
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <IconGlobe className="h-4 w-4 shrink-0 text-gi-deep dark:text-gi" aria-hidden />
                    <span className="text-ink-soft">{t.brandFull}</span>
                  </li>
                </ul>

                {/* Réseaux institutionnels */}
                <div className="mt-6 flex items-center gap-3 border-t border-ink/8 dark:border-white/10 pt-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    Réseaux
                  </span>
                  {socialLinks.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.name}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-ink/12 dark:border-white/12 bg-paper text-ink-soft transition-all hover:border-gi/40 hover:bg-gi/10 hover:text-gi-deep dark:hover:text-gi"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Colonne 2 : Vrais Logos des Partenaires */}
            <div className="flex flex-col justify-center lg:pl-8">
              <div className="mb-5">
                <span className="font-display text-xs font-bold uppercase tracking-wider text-gi-deep dark:text-gi block mb-1">
                  Relations Institutionnelles
                </span>
                <h3 className="font-display text-2xl font-bold text-ink">
                  {t.footer.partners}
                </h3>
                <p className="text-sm text-ink-soft mt-1 max-w-xl">
                  Organisations académiques et techniques qui soutiennent nos initiatives, ateliers et bourses d'excellence.
                </p>
              </div>

              {/* Grille de vrais logos partenaires */}
              <div className="flex flex-wrap items-center gap-5 sm:gap-8 mt-2">
                {partnerLogos.map((partner) => (
                  <div
                    key={partner.name}
                    className="card-panel group relative flex items-center justify-center rounded-2xl bg-white/95 dark:bg-paper-2 p-5 sm:p-6 border border-ink/10 dark:border-white/10 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                    title={partner.title}
                  >
                    <Image
                      src={partner.src}
                      alt={partner.name}
                      width={partner.width}
                      height={partner.height}
                      className="h-14 sm:h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-105 dark:brightness-105"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-ink-soft">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-gi-deep dark:bg-gi" aria-hidden />
                <span>Vous souhaitez devenir partenaire ? <Link href="/contact" className="link-accent font-semibold">Contactez notre bureau</Link></span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Barre légale sombre permanente (harmonisée en clair & sombre) */}
      <div className="bg-[#0a2418] dark:bg-[#040c07] text-[#f4f8f3]">
        <TornEdge className="h-2.5 text-paper md:h-4" />

        <div className="grain relative">
          <div className="halftone absolute inset-0 text-white/10" aria-hidden />
          <div className="relative mx-auto w-[95%] py-6 text-center sm:text-left">
            <p className="text-sm text-white/85 font-medium">{t.footer.copyright}</p>
            <p className="mt-1 text-xs text-white/55">
              Association des Étudiants Polytechniciens Originaires du Koung-Khi · ENSPY Yaoundé, Cameroun.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
