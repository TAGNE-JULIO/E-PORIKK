"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLocale } from "@/context/LocaleContext";
import { ProjectCard, type ProjectItem } from "@/components/projects/ProjectCard";

type ProjectsGridProps = {
  limit?: number;
  showHeader?: boolean;
  showFilters?: boolean;
};

const cardRotations = ["-0.6deg", "0.8deg", "-1.1deg", "0.5deg", "-0.9deg", "1deg", "-0.4deg", "0.7deg"];

export function ProjectsGrid({ limit, showHeader = true, showFilters = false }: ProjectsGridProps) {
  const { t } = useLocale();
  const [filter, setFilter] = useState<string>("all");

  const items = t.projects.items as ProjectItem[];

  const filtered = useMemo(() => {
    const list =
      filter === "all" ? items : items.filter((p) => p.category.toLowerCase() === filter.toLowerCase());
    return limit ? list.slice(0, limit) : list;
  }, [filter, items, limit]);

  const categories = useMemo(() => ["all", ...new Set(items.map((p) => p.category))], [items]);

  return (
    <section className="mx-auto w-[95%] px-4 sm:px-6 py-16 md:py-24">
      {showHeader && (
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-1">
            <p className="font-hand text-lg text-ink-soft md:text-xl">{t.projects.eyebrow}</p>
            <h2 className="font-display text-[clamp(1.9rem,4.6vw,3rem)] leading-[1.03] tracking-[-0.025em] text-balance">
              {t.projects.title}
            </h2>
          </div>
          {limit ? (
            <Link
              href="/projets"
              className="font-display inline-block border-2 border-ink px-5 py-2.5 text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-riso motion-reduce:transition-none"
            >
              {t.projects.seeAll}
            </Link>
          ) : null}
        </div>
      )}

      {showFilters && (
        <div className="-mx-1 mb-8 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat === "all" ? "all" : cat)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-bold transition-colors sm:px-4 ${
                filter === cat || (cat === "all" && filter === "all")
                  ? "bg-ink text-paper"
                  : "bg-paper-2 text-ink hover:bg-gi/30"
              }`}
            >
              {cat === "all" ? t.projects.filterAll : cat}
            </button>
          ))}
        </div>
      )}

      <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            rotate={cardRotations[i % cardRotations.length]}
          />
        ))}
      </ul>
    </section>
  );
}
