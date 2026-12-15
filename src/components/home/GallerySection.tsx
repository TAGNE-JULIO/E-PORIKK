"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/context/LocaleContext";
import { Polaroid } from "@/components/ui/Polaroid";

const rotations = [-2.2, 1.4, -0.8, 2.1, -1.6, 0.5, -1.2, 1.8, -2.4, 0.9, -0.5, 2.3, -1.7, 1.1, -2, 0.7, -1.4, 1.5];
const speeds = [26, 10, 34, 14, 30, 6, 26, 10, 34, 14, 30, 6, 26, 10, 34, 14, 30, 6];

const galleryNotes = [
  { textKey: "note" as const, activityIndex: 0, top: "-6%", left: "-19%", rotate: "-6deg", delai: "0s" },
  { textKey: "note" as const, activityIndex: 1, top: "-17%", left: "14%", rotate: "-4deg", delai: "0.25s" },
  { textKey: "note" as const, activityIndex: 2, top: "-21%", left: "36%", rotate: "3deg", delai: "0.5s" },
  { textKey: "note" as const, activityIndex: 4, top: "-22%", left: "60%", rotate: "-3deg", delai: "0.75s" },
  { textKey: "note" as const, activityIndex: 5, top: "-1%", left: "107%", rotate: "4deg", delai: "1s" },
  { textKey: "teamNote1" as const, top: "36%", left: "-27%", rotate: "-5deg", delai: "1.25s" },
  { textKey: "teamNote2" as const, top: "36%", left: "107%", rotate: "5deg", delai: "1.5s" },
  { textKey: "teamNote3" as const, top: "74%", left: "107%", rotate: "-4deg", delai: "1.75s" },
] as const;

export function GallerySection() {
  const { t } = useLocale();
  const all: Array<{ label: string; image?: string; note?: string }> = [...t.gallery.activities, ...t.gallery.team];
  const [etat, setEtat] = useState<"attente" | "trace">("attente");

  useEffect(() => {
    const id = requestAnimationFrame(() => setEtat("trace"));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="relative -mt-14 sm:-mt-24 lg:-mt-32">
      <h2 className="sr-only">{t.gallery.title}</h2>
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        aria-hidden
        className="block h-14 w-full text-paper-2 sm:h-24 lg:h-32"
      >
        <path d="M0 140V134C250 44 520 8 720 8s470 36 720 126v6Z" fill="currentColor" />
        <path d="M0 133C250 43 520 7 720 7s470 36 720 126" fill="none" stroke="var(--ink)" strokeOpacity="0.16" strokeWidth="1.5" />
      </svg>
      <div className="grain relative bg-paper-2 pb-20 md:pb-28">
        <div data-etat={etat} className="relative mx-auto w-[95%] px-4 sm:px-6 pt-6 lg:pt-20">
          <ul className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-6 lg:gap-x-7 lg:gap-y-10">
            {all.map((item, i) => (
              <Polaroid
                key={`${item.label}-${i}`}
                image={item.image}
                label={item.label}
                rotate={rotations[i] ?? (i % 2 ? 1.2 : -1.2)}
                speed={speeds[i] ?? 20}
              />
            ))}
          </ul>

          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            {galleryNotes.map((note) => {
              const text =
                note.textKey === "note"
                  ? t.gallery.activities[note.activityIndex]?.note
                  : t.gallery[note.textKey];
              if (!text) return null;
              return (
                <p
                  key={`${note.top}-${note.left}`}
                  className="note absolute w-48 font-hand text-xl leading-snug text-gi-ink"
                  style={{
                    top: note.top,
                    left: note.left,
                    rotate: note.rotate,
                    ["--delai" as string]: note.delai,
                  }}
                >
                  {text}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
