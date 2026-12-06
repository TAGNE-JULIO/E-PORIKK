"use client";

import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { useLocale } from "@/context/LocaleContext";

export function AboutPageHero() {
  const { t } = useLocale();

  return (
    <PageHero eyebrow={t.about.pageEyebrow} title={t.about.pageTitle} intro={t.about.pageIntro}>
      <div className="about-hero-anchors">
        {t.about.pageAnchors.map((a) => (
          <Link key={a.id} href={`#${a.id}`} className="about-hero-anchor">
            {a.label}
          </Link>
        ))}
      </div>
    </PageHero>
  );
}
