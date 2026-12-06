"use client";

import Link from "next/link";
import { NdopFabricDecor } from "@/components/ui/NdopFabricDecor";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useLocale } from "@/context/LocaleContext";

type Variant = "home" | "about";

function MissionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function VisionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function MissionColumn({ variant }: { variant: Variant }) {
  const { t } = useLocale();
  const mission = t.about.missionBlock;
  const isHome = variant === "home";

  if (isHome) {
    return (
      <article className="card-panel relative border-gi-deep/25 bg-[#0b4a28] p-8 text-white dark:border-gi/30 dark:bg-[#0d351e] md:p-10">
        <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-gi text-[#07120a]">
          <MissionIcon className="h-5 w-5" />
        </div>
        <h3 className="font-display text-2xl text-white md:text-3xl">{mission.sectionLabel}</h3>
        <p className="mt-2 font-hand text-lg text-[#b8e986] dark:text-[#86efac]">{mission.title}</p>
        <p className="mt-6 text-base leading-relaxed text-white/90 md:text-lg">{mission.quote}</p>
        <ul className="mt-6 space-y-3">
          {mission.pillars.map((pillar) => (
            <li key={pillar.title} className="flex items-start gap-3 text-sm text-white/85 md:text-base">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b8e986]" aria-hidden />
              <span>{pillar.title}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm italic leading-relaxed text-white/75">{mission.footer}</p>
      </article>
    );
  }

  return (
    <div>
      <SectionEyebrow>{mission.sectionLabel}</SectionEyebrow>
      <h3 className="font-display mt-2 text-3xl text-ink">{mission.title}</h3>
      <blockquote className="mt-6 border-l-2 border-gi pl-5 text-lg leading-relaxed text-ink">{mission.quote}</blockquote>
      <ul className="mt-8 space-y-7">
        {mission.pillars.map((pillar, i) => (
          <li key={pillar.title} className="flex gap-4">
            <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center bg-gi-deep text-sm font-bold text-white">{i + 1}</span>
            <div>
              <h4 className="font-display text-lg text-ink">{pillar.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pillar.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function VisionColumn({ variant }: { variant: Variant }) {
  const { t } = useLocale();
  const vision = t.about.visionBlock;
  const isHome = variant === "home";

  if (isHome) {
    return (
      <article className="card-panel relative border-orange/30 bg-orange p-8 text-[#0a2418] dark:border-orange/40 dark:bg-[#231409] dark:text-ink md:p-10">
        <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-[#fcfefb] text-[#0b4a28] dark:bg-orange/20 dark:text-orange">
          <VisionIcon className="h-5 w-5" />
        </div>
        <h3 className="font-display text-2xl md:text-3xl">{vision.sectionLabel}</h3>
        <p className="mt-2 font-hand text-lg text-[#053515] dark:text-orange">{vision.title}</p>
        <p className="mt-6 text-base leading-relaxed md:text-lg">{vision.quote}</p>
        {vision.paragraphs.map((p) => (
          <p key={p.slice(0, 32)} className="mt-4 text-sm leading-relaxed text-[#243d30] dark:text-ink-soft md:text-[0.9375rem]">
            {p}
          </p>
        ))}
        <p className="mt-8 border-t border-[#0a2418]/15 dark:border-orange/25 pt-6 text-sm font-medium leading-relaxed md:text-base">{vision.closing}</p>
      </article>
    );
  }

  return (
    <div>
      <SectionEyebrow>{vision.sectionLabel}</SectionEyebrow>
      <h3 className="font-display mt-2 text-3xl text-ink">{vision.title}</h3>
      <blockquote className="mt-6 border-l-2 border-orange pl-5 text-lg leading-relaxed text-ink">{vision.quote}</blockquote>
      <p className="mt-6 text-sm leading-relaxed text-ink-soft md:text-base">{vision.intro}</p>
      <ul className="mt-6 space-y-3">
        {vision.ambitions.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-soft md:text-base">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-orange" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8 border-t border-ink/10 pt-6 text-sm leading-relaxed text-ink-soft">{vision.closing}</p>
    </div>
  );
}

function HomeMissionVisionBanner() {
  const { t } = useLocale();
  const b = t.home.missionVisionBanner;

  return (
    <NdopFabricDecor variant="inset" className="ndop-fabric-frame mb-12 lg:mb-14">
      <div className="grain readable-grain relative py-12 md:py-16">
        <div className="relative px-3 sm:px-5">
          <SectionEyebrow tone="dark" className="mb-4">
            {t.brand}
          </SectionEyebrow>
          <h2
            id="home-mission-vision"
            className="text-on-dark font-display max-w-4xl text-[clamp(1.875rem,4.5vw,2.875rem)] leading-[1.1] tracking-[-0.02em]"
          >
            {b.line1}{" "}
            <span className="text-marker">{b.line1Highlight}</span>
            <span className="text-on-dark-muted mt-3 block text-lg font-normal sm:text-xl">{b.line2}</span>
          </h2>
        </div>
      </div>
    </NdopFabricDecor>
  );
}

function HomeImpactStrip() {
  const { t } = useLocale();
  const impact = t.home.impactStrip;

  return (
    <div className="card-panel mt-12 px-6 py-12 text-center sm:px-10">
      <p className="font-display text-xs font-semibold tracking-[0.2em] text-gi-deep dark:text-gi uppercase">{impact.eyebrow}</p>
      <ul className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {impact.stats.map((stat) => (
          <li key={stat.label}>
            <p className="font-display text-5xl leading-none text-orange sm:text-6xl">{stat.value}</p>
            <p className="mt-3 text-base text-ink md:text-lg">{stat.label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MissionVisionSection({ variant = "home" }: { variant?: Variant }) {
  const { t } = useLocale();
  const isHome = variant === "home";

  return (
    <section
      id={isHome ? "mission" : undefined}
      className={isHome ? "section-y border-t border-ink/8 bg-paper" : "section-y bg-paper-2"}
      aria-labelledby={isHome ? "home-mission-vision" : "about-mission-vision"}
    >
      <div className="mx-auto w-[95%] px-2 sm:px-4 lg:px-6">
        {isHome ? (
          <>
            <HomeMissionVisionBanner />
            <div className="grid gap-8 lg:grid-cols-2">
              <MissionColumn variant="home" />
              <VisionColumn variant="home" />
            </div>
            <HomeImpactStrip />
            <p className="mt-14 text-center">
              <Link
                href="/a-propos"
                className="btn-secondary inline-flex items-center gap-2"
              >
                {t.about.pageTitle}
                <span aria-hidden>→</span>
              </Link>
            </p>
          </>
        ) : (
          <>
            <div className="mx-auto mb-12 w-full max-w-5xl text-center">
              <SectionEyebrow className="justify-center">{t.brand}</SectionEyebrow>
              <h2 id="about-mission-vision" className="font-display text-4xl tracking-[-0.02em] text-ink lg:text-5xl">
                {t.home.missionVisionHeadline}
              </h2>
            </div>
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
              <MissionColumn variant="about" />
              <VisionColumn variant="about" />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
