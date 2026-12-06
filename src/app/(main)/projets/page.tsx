"use client";

import { FlagshipProjectsSection } from "@/components/sections/FlagshipProjectsSection";
import { JoinCtaSection } from "@/components/home/JoinCtaSection";
import { PageHero } from "@/components/layout/PageHero";
import { useLocale } from "@/context/LocaleContext";

export default function ProjectsPage() {
  const { t } = useLocale();

  return (
    <>
      <PageHero title={t.projects.pageTitle} intro={t.projects.pageIntro}>
        <ul className="mt-8 flex flex-wrap gap-2">
          {t.projects.stats.map((stat) => (
            <li key={stat} className="rounded-full bg-orange px-3 py-1 text-xs font-bold text-ink sm:text-sm">
              {stat}
            </li>
          ))}
        </ul>
      </PageHero>
      <FlagshipProjectsSection />
      <JoinCtaSection />
    </>
  );
}
