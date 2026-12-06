"use client";

import Image from "next/image";
import { useLocale } from "@/context/LocaleContext";
import { SCRAPBOOK_IMAGES } from "@/lib/i18n";
import { mediaUrl } from "@/lib/media";

const rotateCycle = [-1.8, -0.9, 0, 0.9, 1.8];
const wideIndices = new Set([19, 20, 23]);

export function ScrapbookSection() {
  const { t } = useLocale();

  return (
    <section className="grain relative py-16 md:py-24">
      <div className="grid-paper absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto w-[95%] px-4 sm:px-6">
        <div className="mb-10 flex items-center gap-5">
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-[clamp(1.9rem,4.6vw,3rem)] leading-[1.03] tracking-[-0.025em] text-balance">
              {t.scrapbook.title}
            </h2>
          </div>
          <svg
            viewBox="0 0 80 110"
            fill="none"
            aria-hidden
            style={{ rotate: "-6deg" }}
            stroke="currentColor"
            strokeWidth={3.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none h-auto w-8 shrink-0 text-riso/60 md:w-10"
          >
            <path d="M24 16v78" />
            <path d="M24 40c16 0 32 8 32 28" />
            <circle cx="24" cy="10" r="7" />
            <circle cx="24" cy="100" r="7" />
            <circle cx="56" cy="74" r="7" />
          </svg>
        </div>
        <ul className="grid grid-flow-row-dense grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6 lg:grid-cols-6">
          {SCRAPBOOK_IMAGES.map((file, i) => {
            const rotate = rotateCycle[i % rotateCycle.length] ?? 0;
            const mt = i % 5 === 1 || i % 5 === 4 ? "lg:mt-8" : "";
            const span = wideIndices.has(i) ? "col-span-2" : "";
            return (
              <li key={file} className={`reveal ${mt} ${span}`.trim()}>
                <figure className="snap straighten" style={{ rotate: `${rotate}deg` }}>
                  <div className="relative aspect-3/4 overflow-hidden bg-ink/10">
                    <Image
                      src={mediaUrl(file)}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw"
                    />
                  </div>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
