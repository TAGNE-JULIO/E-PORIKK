"use client";

import { AboutSectionHeader } from "@/components/about/AboutSectionHeader";
import { useLocale } from "@/context/LocaleContext";
import { usePublishedPublications } from "@/hooks/usePublishedPublications";
import { formatCalendarDate } from "@/lib/date-format";

export function AboutAchievementsSection() {
  const { t } = useLocale();
  const a = t.about.achievements;
  const published = usePublishedPublications("achievements");
  const items = [
    ...published.map((item) => ({
      key: item.id,
      date: formatCalendarDate(item.eventDate),
      title: item.title,
      text: item.body || item.summary,
    })),
    ...a.items.map((item, index) => ({
      key: `${item.year}-${item.title}-${index}`,
      date: item.year,
      title: item.title,
      text: item.text,
    })),
  ];

  return (
    <section id="realisations" className="section-y border-t border-ink/8 bg-paper-2" aria-labelledby="about-achievements-title">
      <div className="mx-auto w-[95%] px-2 sm:px-4 lg:px-6">
        <AboutSectionHeader
          eyebrow={a.sectionLabel}
          title={a.title}
          intro={a.intro}
          titleId="about-achievements-title"
        />

        <ol className="mt-12 space-y-0 lg:mt-14">
          {items.map((item, index) => (
            <li
              key={item.key}
              className="grid gap-4 border-t border-ink/10 py-8 first:border-t-0 first:pt-0 md:grid-cols-[9rem_1fr] md:gap-8 lg:py-10"
            >
              <p className="about-achievement-year md:pt-1">{item.date}</p>
              <div className="card-panel p-6 md:p-7">
                <h3 className="font-display text-xl tracking-[-0.02em] text-gi-deep dark:text-gi md:text-2xl">{item.title}</h3>
                <p className="prose-lead mt-3 text-sm leading-relaxed md:text-base">{item.text}</p>
                <span className="sr-only">{index + 1} sur {items.length}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
