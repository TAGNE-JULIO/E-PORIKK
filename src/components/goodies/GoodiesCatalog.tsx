"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { listGoodies, type GoodieItem } from "@/lib/api";
import { useLocale } from "@/context/LocaleContext";
import { usePublishedPublications } from "@/hooks/usePublishedPublications";
import { formatCalendarDate } from "@/lib/date-format";

export function GoodiesCatalog() {
  const { t } = useLocale();
  const published = usePublishedPublications("goodies");
  const [items, setItems] = useState<GoodieItem[] | null>(null);
  useEffect(() => {
    let cancelled = false;
    listGoodies()
      .then((data) => {
        if (!cancelled) setItems(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!cancelled) setItems([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const catalogItems: GoodieItem[] = [
    ...published.map((item) => ({
      id: item.id,
      titre: item.title,
      description: [item.summary, item.body].filter(Boolean).join("\n\n"),
      prix: item.price ?? undefined,
      eventDate: item.eventDate,
      images: item.imageUrl ? [{ url: item.imageUrl }] : [],
    })),
    ...(items ?? []),
  ];

  if (items === null) {
    return <p className="text-ink-soft">{t.goodies.loading}</p>;
  }

  if (!catalogItems.length) {
    return (
      <div className="card-panel border-dashed p-12 text-center">
        <p className="font-display text-lg text-gi-deep dark:text-gi">{t.goodies.empty}</p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {catalogItems.map((item) => (
        <li key={item.id} className="card-panel p-5 md:p-6">
          {item.images?.[0]?.url ? (
            <div className="relative mb-4 aspect-[4/3] overflow-hidden bg-kraft">
              <Image src={item.images[0].url} alt={item.titre} fill unoptimized className="object-cover" />
            </div>
          ) : null}
          <h2 className="font-display text-xl font-bold text-ink">{item.titre}</h2>
          {item.eventDate ? <p className="mt-2 text-xs font-medium text-ink-soft">{formatCalendarDate(item.eventDate)}</p> : null}
          {item.description ? <p className="prose-lead mt-2 whitespace-pre-line text-sm">{item.description}</p> : null}
          {item.prix != null ? (
            <p className="mt-3 font-display text-base font-semibold text-orange">{item.prix.toLocaleString("fr-FR")} FCFA</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
