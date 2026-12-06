"use client";

import { useEffect } from "react";
import { useLocale } from "@/context/LocaleContext";
import { GANDAL_VIDEO } from "@/lib/i18n";

type VideoModalProps = {
  open: boolean;
  onClose: () => void;
};

export function VideoModal({ open, onClose }: VideoModalProps) {
  const { t } = useLocale();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-3 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <button type="button" className="absolute inset-0 bg-ink/70" aria-label={t.projects.close} onClick={onClose} />
      <div className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto bg-paper-2 p-4 shadow-2xl sm:max-h-[90vh] md:p-6">
        <div className="flex items-start justify-between gap-3 sm:gap-4">
          <h2 className="font-hand text-xl font-bold text-balance text-ink sm:text-2xl">{t.projects.gandalModalTitle}</h2>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 bg-ink px-3 py-1 text-sm text-paper hover:bg-gi-ink"
          >
            {t.projects.close}
          </button>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{t.projects.gandalModalText}</p>
        <div className="mt-4 aspect-video overflow-hidden bg-ink/10">
          <iframe
            src={GANDAL_VIDEO}
            title={t.projects.gandalModalTitle}
            className="h-full w-full border-0"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
