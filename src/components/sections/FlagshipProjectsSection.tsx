"use client";

import Image from "next/image";
import Link from "next/link";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useLocale } from "@/context/LocaleContext";
import { usePublishedPublications } from "@/hooks/usePublishedPublications";
import { formatCalendarDate } from "@/lib/date-format";

type ProjectCardItem = {
  id: string;
  title: string;
  description: string;
  tags?: string[];
  imageUrl?: string;
  body?: string;
  eventDate?: string;
};

export function FlagshipProjectsSection({ compact = false }: { compact?: boolean }) {
  const { t } = useLocale();
  const fp = t.flagshipProjects;
  const published = usePublishedPublications("projects");
  const items: ProjectCardItem[] = [
    ...published.map((item): ProjectCardItem => ({
      id: item.id,
      title: item.title,
      description: item.summary,
      tags: item.tags,
      imageUrl: item.imageUrl || undefined,
      body: item.body,
      eventDate: item.eventDate,
    })),
    ...fp.items.map((item): ProjectCardItem => ({
      id: item.id,
      title: item.title,
      description: item.description,
      tags: item.tags,
    })),
  ];
  const visibleItems = compact ? items.slice(0, 3) : items;

  return (
    <section id="projets-phares" className="section-y bg-paper-2" aria-labelledby="flagship-projects-title">
      <div className="mx-auto w-[95%] px-2 sm:px-4 lg:px-6">
        <header className="w-full max-w-5xl">
          <SectionEyebrow>{fp.eyebrow}</SectionEyebrow>
          <h2
            id="flagship-projects-title"
            className="font-display text-[clamp(1.85rem,4.5vw,2.75rem)] leading-[1.05] tracking-[-0.025em] text-ink"
          >
            {fp.title}
          </h2>
          <p className="prose-lead mt-4">{fp.intro}</p>
        </header>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:gap-6">
          {visibleItems.map((item, index) => (
            <li key={item.id} className="card-panel reveal flex flex-col p-7 md:p-8">
              {item.imageUrl ? (
                <div className="relative mb-5 aspect-[16/8] overflow-hidden bg-kraft">
                  <Image src={item.imageUrl} alt="" fill unoptimized className="object-cover" />
                </div>
              ) : null}
              <span className="font-display text-sm font-semibold tracking-[0.2em] text-gi uppercase">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-2 text-xl leading-snug text-ink md:text-2xl">{item.title}</h3>
              {item.eventDate ? <p className="mt-2 text-xs font-medium text-ink-soft">{formatCalendarDate(item.eventDate)}</p> : null}
              <p className="prose-lead mt-4 flex-1 text-sm md:text-base">{item.description}</p>
              {item.body ? <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink-soft">{item.body}</p> : null}
              {item.tags?.length ? (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-gi/25 bg-kraft/50 px-3 py-1 text-xs font-semibold text-gi-ink"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>

        {compact ? (
          <p className="mt-12 text-center md:text-left">
            <Link href="/projets" className="btn-primary inline-flex items-center gap-2">
              {fp.seeAll}
              <span aria-hidden>→</span>
            </Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}
