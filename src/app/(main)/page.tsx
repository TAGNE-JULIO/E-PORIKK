import { FlagshipProjectsSection } from "@/components/sections/FlagshipProjectsSection";
import { HeroSection } from "@/components/home/HeroSection";
import { JoinCtaSection } from "@/components/home/JoinCtaSection";
import { HomeValuesSection } from "@/components/home/HomeValuesSection";
import { StatsBanner } from "@/components/home/StatsBanner";
import { MissionVisionSection } from "@/components/sections/MissionVisionSection";
import { TopManagementSection } from "@/components/sections/TopManagementSection";
import { HomeEventsSection } from "@/components/home/HomeEventsSection";
import { NdopFabricDivider } from "@/components/ui/NdopFabricDecor";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBanner />
      <NdopFabricDivider />
      <MissionVisionSection variant="home" />
      <NdopFabricDivider className="opacity-95" />
      <FlagshipProjectsSection compact />
      <NdopFabricDivider className="opacity-95" />
      <HomeEventsSection />
      <HomeValuesSection />
      <TopManagementSection />
      <JoinCtaSection />
    </>
  );
}
