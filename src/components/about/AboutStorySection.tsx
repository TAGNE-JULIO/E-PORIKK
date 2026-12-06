"use client";

import { AboutSectionHeader } from "@/components/about/AboutSectionHeader";
import { useLocale } from "@/context/LocaleContext";

export function AboutStorySection() {
  const { t } = useLocale();
  const s = t.about.story;
  const impact = t.about.impact;

  return (
    <section id="histoire" className="section-y bg-paper" aria-labelledby="about-story-title">
      <div className="mx-auto w-[95%] px-2 sm:px-4 lg:px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(280px,340px)] lg:gap-14 xl:gap-16">
          <div>
            <AboutSectionHeader
              eyebrow={s.sectionLabel}
              title={s.title}
              intro={s.lead}
              align="left"
              titleId="about-story-title"
            />

            <ol className="about-timeline mt-10 md:mt-12">
              {s.milestones.map((m) => (
                <li key={m.title} className="about-timeline-item">
                  <h3 className="font-display text-lg tracking-[-0.02em] text-gi-deep dark:text-gi md:text-xl">{m.title}</h3>
                  <p className="prose-lead mt-2 text-sm leading-relaxed md:text-base">{m.text}</p>
                </li>
              ))}
            </ol>

            {s.closing ? (
              <p className="prose-lead mt-10 border-l-2 border-gi pl-5 text-base italic md:text-lg">{s.closing}</p>
            ) : null}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="about-impact-card rounded-sm p-6 md:p-8">
              <p className="font-display text-xs font-semibold tracking-[0.2em] text-gi-deep dark:text-gi uppercase">{impact.eyebrow}</p>
              <h3 className="font-display mt-2 text-2xl tracking-[-0.02em] text-ink">{impact.title}</h3>
              <ul className="mt-8 space-y-7">
                {impact.stats.map((stat) => (
                  <li key={stat.label} className="border-t border-ink/10 pt-6 first:border-t-0 first:pt-0">
                    <p className="font-display text-4xl leading-none text-orange md:text-5xl">{stat.value}</p>
                    <p className="mt-2 text-sm text-ink-soft md:text-base">{stat.label}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
