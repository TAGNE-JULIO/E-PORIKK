"use client";

import { GoodiesCatalog } from "@/components/goodies/GoodiesCatalog";
import { JoinCtaSection } from "@/components/home/JoinCtaSection";
import { PageHero } from "@/components/layout/PageHero";
import { SiteContainer } from "@/components/layout/SiteContainer";
import { useLocale } from "@/context/LocaleContext";

export default function GoodiesPage() {
  const { t } = useLocale();

  return (
    <>
      <PageHero title={t.goodies.title} intro={t.goodies.intro}>
        <p className="mt-6 inline-block rounded-full border border-marker/40 bg-gi/20 px-4 py-1.5 font-display text-xs font-bold tracking-wide text-marker uppercase sm:text-sm">
          {t.goodies.badge}
        </p>
      </PageHero>

      <section className="section-y-tight bg-paper">
        <SiteContainer>
          <p className="prose-lead max-w-2xl">{t.goodies.process}</p>
          <div className="mt-10">
            <GoodiesCatalog />
          </div>
        </SiteContainer>
      </section>

      <JoinCtaSection />
    </>
  );
}
