"use client";

import { AboutSectionHeader } from "@/components/about/AboutSectionHeader";
import { NdopFabricDivider } from "@/components/ui/NdopFabricDecor";
import { useLocale } from "@/context/LocaleContext";

function MissionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path
        d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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

export function AboutMissionVisionPanels() {
  const { t } = useLocale();
  const mission = t.about.missionBlock;
  const vision = t.about.visionBlock;

  return (
    <section id="mission" className="section-y bg-paper" aria-labelledby="about-mission-vision-title">
      <div className="mx-auto w-[95%] px-2 sm:px-4 lg:px-6">
        <AboutSectionHeader
          eyebrow={t.brand}
          title={t.home.missionVisionHeadline}
          titleId="about-mission-vision-title"
        />

        <NdopFabricDivider className="my-10 md:my-12" />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <article className="card-panel relative border-gi-deep/25 bg-[#0b4a28] p-8 text-white dark:border-gi/30 dark:bg-[#0d351e] md:p-10">
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-gi text-[#07120a]">
              <MissionIcon className="h-5 w-5" />
            </div>
            <h3 className="font-display text-2xl text-white md:text-3xl">{mission.sectionLabel}</h3>
            <p className="mt-2 font-hand text-lg text-[#b8e986] dark:text-[#86efac]">{mission.title}</p>
            <p className="mt-6 text-base leading-relaxed text-white/90 md:text-lg">{mission.quote}</p>
            <ul className="mt-8 space-y-5">
              {mission.pillars.map((pillar) => (
                <li key={pillar.title}>
                  <h4 className="font-display text-base font-semibold text-white md:text-lg">{pillar.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/80 md:text-[0.9375rem]">{pillar.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-white/15 pt-6 text-sm italic leading-relaxed text-white/75">{mission.footer}</p>
          </article>

          <article className="card-panel relative border-orange/30 bg-orange p-8 text-[#0a2418] dark:border-orange/40 dark:bg-[#231409] dark:text-ink md:p-10">
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-[#fcfefb] text-[#0b4a28] dark:bg-orange/20 dark:text-orange">
              <VisionIcon className="h-5 w-5" />
            </div>
            <h3 className="font-display text-2xl md:text-3xl">{vision.sectionLabel}</h3>
            <p className="mt-2 font-hand text-lg text-[#053515] dark:text-orange">{vision.title}</p>
            <p className="mt-6 text-base leading-relaxed md:text-lg">{vision.quote}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#243d30] dark:text-ink-soft md:text-base">{vision.intro}</p>
            <ul className="mt-6 space-y-3">
              {vision.ambitions.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed md:text-[0.9375rem]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0b4a28] dark:bg-orange" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-[#0a2418]/15 dark:border-orange/25 pt-6 text-sm font-medium leading-relaxed md:text-base">{vision.closing}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
