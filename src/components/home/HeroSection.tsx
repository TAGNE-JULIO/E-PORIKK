"use client";

import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SiteContainer } from "@/components/layout/SiteContainer";
import { NdopFabricDecor } from "@/components/ui/NdopFabricDecor";
import { useLocale } from "@/context/LocaleContext";
import { usePublishedPublications } from "@/hooks/usePublishedPublications";
import { useEffect, useRef, useState } from "react";

/** Compteur animé vers la valeur cible */
function AnimatedCounter({
  target,
  suffix = "",
  duration = 1800,
  delay = 0,
}: {
  target: number;
  suffix?: string;
  duration?: number;
  delay?: number;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let raf: number;
    const startTime = performance.now() + delay;
    const animate = (now: number) => {
      const elapsed = Math.max(0, now - startTime);
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [started, target, duration, delay]);

  return (
    <span ref={ref}>
      {count.toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}

/** Badge institutionnel avec icône */
function TrustBadge({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-ink/12 dark:border-white/15 bg-paper/80 dark:bg-paper-2/85 px-3.5 py-1.5 text-xs font-semibold text-ink-soft backdrop-blur-sm shadow-sm">
      <span className="text-gi-deep dark:text-gi">{icon}</span>
      {label}
    </div>
  );
}

export function HeroSection() {
  const { t } = useLocale();
  const publishedMembers = usePublishedPublications("board");
  const sponsor = publishedMembers.find((member) => /parrain/i.test(member.role));
  const president = publishedMembers.find((member) => /président|president/i.test(member.role));
  const portraits = [
    {
      src: sponsor?.imageUrl || "/parrain.jpg",
      name: sponsor?.title || "Parrain E-PORIKK",
      role: "Parrain",
    },
    {
      src: president?.imageUrl || t.about.leadership.members[0]?.image || "/portraits/image-president.png",
      name: president?.title || t.about.leadership.members[0]?.name || "Président E-PORIKK",
      role: "Président",
    },
  ];
  const [portraitIndex, setPortraitIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPortraitIndex((current) => (current + 1) % portraits.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [portraits.length]);

  return (
    <section
      id="accueil"
      className="grain relative overflow-hidden border-b border-ink/8 pb-0 pt-10 md:pt-14"
    >
      {/* Grille papier de fond */}
      <div className="grid-paper absolute inset-0 opacity-25" aria-hidden />

      {/* Halo lumineux subtil en arrière-plan */}
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(circle, var(--gi) 0%, transparent 70%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-[400px] w-[400px] rounded-full opacity-5"
        style={{
          background:
            "radial-gradient(circle, var(--orange) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <SiteContainer className="relative pb-12 md:pb-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-stretch lg:gap-12 xl:gap-16">
          {/* ── Contenu texte ── */}
          <div className="flex flex-1 flex-col justify-center">
            {/* Badges de confiance */}
            <div className="mb-6 flex flex-wrap gap-2">
              {/* {/* <TrustBadge
                icon={
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 2L3 7v7c0 5.1 3.84 9.87 9 11 5.16-1.13 9-5.9 9-11V7L12 2z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                }
                label="Association officielle ENSPY"
              /> */}
              <TrustBadge
                icon={
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                }
                label="5 groupements du Koung-Khi"
              />
              <TrustBadge
                icon={
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                }
                label="Plan d'Action 2026/2027"
              />
            </div>

            {/* Tagline + Titre principal */}
            <p className="font-display text-sm font-bold tracking-[0.2em] text-gi-deep dark:text-gi uppercase">
              {t.hero.tagline}
            </p>
            <h1 className="heading-display mt-3">
              {t.hero.title}{" "}
              <span className="surligne surligne-anime">{t.hero.titleHighlight}</span>.
            </h1>
            <p className="prose-lead mt-5 max-w-3xl">
              {t.hero.subtitle}{" "}
              <span className="font-semibold text-ink">{t.hero.subtitleHighlight}</span>.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink md:text-lg">
              {t.hero.note}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/rejoindre" className="btn-primary">
                {t.hero.join}
              </Link>
              <Link href="/projets" className="btn-secondary">
                {t.hero.projects}
              </Link>
              <Link
                href="/a-propos"
                className="btn-secondary !bg-paper hover:!bg-paper-2"
              >
                Découvrir l'association
              </Link>
            </div>

            {/* Stats inline — compteurs animés */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-ink/8 dark:border-white/10 pt-8">
              {[
                { target: 5, suffix: "", label: "Groupements représentés" },
                { target: 4, suffix: "", label: "Chantiers livrés 2026" },
                { target: 5, suffix: " axes", label: "Plan d'Action 2026/2027" },
              ].map((stat, i) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-black leading-none text-gi-deep dark:text-gi sm:text-3xl">
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      delay={i * 150}
                    />
                  </p>
                  <p className="mt-1 text-xs text-ink-soft sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Visuel Ndop + Logo ── */}
          <div className="relative mx-auto w-full max-w-lg flex-1 lg:mx-0 lg:max-w-none">
            <NdopFabricDecor
              variant="panel"
              priority
              className="ndop-fabric-frame min-h-[18rem] lg:min-h-[22rem]"
            >
              <div className="flex h-full min-h-[18rem] flex-col items-center justify-center gap-4 p-5 sm:p-7 md:p-8 lg:min-h-[22rem]">
                <article className="group relative h-[260px] w-full overflow-hidden rounded-lg border border-white/45 bg-[#071a10] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] sm:h-[300px] md:h-[350px] lg:h-[380px]">
                  {portraits.map((portrait, index) => (
                    <div
                      key={`${portrait.role}-${portrait.src}`}
                      className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                        portraitIndex === index ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <Image
                        src={portrait.src}
                        alt={`${portrait.role} — ${portrait.name}`}
                        fill
                        unoptimized
                        priority={index === 0}
                        sizes="(max-width: 768px) 100vw, 540px"
                        className="object-contain object-center transition-transform duration-700 group-hover:scale-[1.015]"
                      />
                    </div>
                  ))}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071a10] to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-center text-white md:p-5">
                    <p className="mb-1 text-[10px] font-black uppercase tracking-[0.24em] text-[#f6bd52]">
                      {portraits[portraitIndex]?.role}
                    </p>
                    <p className="font-display text-lg font-bold leading-tight md:text-2xl">
                      {portraits[portraitIndex]?.name}
                    </p>
                  </div>
                </article>

                <div className="readable-panel flex h-[74px] w-full items-center justify-center rounded-sm px-5 py-2 shadow-xl md:h-[86px]">
                  <BrandLogo
                    variant="header"
                    className="mx-auto !h-[54px] sm:!h-[58px] md:!h-[68px]"
                    priority
                  />
                </div>

                {/* Encadré institutionnel sous le logo */}
                <div className="w-full rounded-xl border border-white/25 bg-[#071a10]/55 p-4 text-center backdrop-blur-md">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/80">
                    Département du
                  </p>
                  <p className="mt-0.5 font-display text-base font-semibold text-white">
                    Koung‑Khi.
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-3">
                    <span className="h-px flex-1 bg-white/25" />
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-white/75">
                      Cameroun
                    </span>
                    <span className="h-px flex-1 bg-white/25" />
                  </div>
                </div>
              </div>
            </NdopFabricDecor>

            {/* Badge flottant "Rejoindre" */}
            <div
              className="absolute -bottom-5 -left-4 z-10 hidden rounded-2xl border border-ink/10 dark:border-white/10 bg-paper-2/95 px-4 py-3 shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 sm:flex items-center gap-3 lg:-left-6"
              aria-hidden
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gi/15 text-gi">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M19 8v6m3-3h-6" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gi-deep dark:text-gi">
                  Rejoindre
                </p>
                <p className="text-xs font-semibold text-ink-soft">Adhésion libre · 2 min</p>
              </div>
            </div>

            {/* Badge flottant "Bourses" */}
            <div
              className="absolute -right-4 top-6 z-10 hidden rounded-2xl border border-ink/10 dark:border-white/10 bg-paper-2/95 px-4 py-3 shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 sm:flex items-center gap-3 lg:-right-6"
              aria-hidden
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange/15 text-orange">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-orange-deep dark:text-orange">
                  Bourses & Prix
                </p>
                <p className="text-xs font-semibold text-ink-soft">Excellence ENSPY</p>
              </div>
            </div>
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
