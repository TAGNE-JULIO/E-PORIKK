"use client";

import { AboutAchievementsSection } from "@/components/about/AboutAchievementsSection";
import { AboutMissionVisionPanels } from "@/components/about/AboutMissionVisionPanels";
import { AboutPageHero } from "@/components/about/AboutPageHero";
import { AboutStorySection } from "@/components/about/AboutStorySection";
import { AboutValuesSection } from "@/components/about/AboutValuesSection";
import { ExecutiveBoardSection } from "@/components/sections/ExecutiveBoardSection";
import { JoinCtaSection } from "@/components/home/JoinCtaSection";
import { TopManagementSection } from "@/components/sections/TopManagementSection";

export default function AboutPage() {
  return (
    <div className="about-page">
      <AboutPageHero />
      <AboutStorySection />
      <AboutAchievementsSection />
      <AboutMissionVisionPanels />
      <AboutValuesSection />
      <TopManagementSection />
      <ExecutiveBoardSection />
      <JoinCtaSection />
    </div>
  );
}
