"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "@/context/LocaleContext";
import { GANDAL_VIDEO } from "@/lib/i18n";

export type ProjectItem = {
  id: string;
  category: string;
  status: "done" | "progress" | "prototype";
  title: string;
  description: string;
  tags: string[];
  video?: boolean;
};

type ProjectCardProps = {
  project: ProjectItem;
  rotate?: string;
};

function ServerSketch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden
      stroke="currentColor"
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M14 20 86 18l1 20-74 2Z" />
      <path d="M13 44 87 42l1 20-76 2Z" />
      <path d="M12 68 88 66l1 20-78 2Z" />
      <path d="M24 29h.01M23 53h.01M22 77h.01" strokeWidth={7} />
      <path d="M56 28h22M55 52h22M54 76h22" />
    </svg>
  );
}

export function ProjectCard({ project, rotate = "-0.6deg" }: ProjectCardProps) {
  const { t } = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const statusLabel = t.projects.status[project.status];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = (e: Event) => {
      e.preventDefault();
      dialog.close();
    };
    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, []);

  const openVideo = () => {
    dialogRef.current?.showModal();
  };

  const linedStyle = {
    backgroundImage:
      "repeating-linear-gradient(to bottom, transparent 0 1.68rem, color-mix(in oklab, var(--riso) 14%, transparent) 1.68rem 1.75rem)",
    lineHeight: "1.75rem",
  };

  return (
    <li className="sheet straighten reveal relative flex flex-col p-6 pt-8 md:p-7 md:pt-9" style={{ rotate }}>
      <span aria-hidden className="tape absolute -top-3 left-1/2 h-5 w-20 -translate-x-1/2 rotate-[-2deg] md:h-6 md:w-24" />
      <ServerSketch className="pointer-events-none absolute right-4 bottom-4 h-auto w-14 text-ink/12 md:w-16" />

      <div className="flex items-start justify-between gap-3">
        <p className="font-hand text-lg text-riso">{project.category}</p>
        <span className="stamp font-hand inline-block shrink-0 rotate-[3deg] px-2 py-0.5 text-xs tracking-wide text-gi-ink uppercase md:text-sm">
          {statusLabel}
        </span>
      </div>

      <h3 className="font-display mt-3 text-xl leading-tight tracking-[-0.02em] text-balance md:text-2xl">{project.title}</h3>
      <p className="mt-3 text-pretty text-ink-soft" style={linedStyle}>
        {project.description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2 pt-1 pr-16">
        {project.tags.map((tag) => (
          <li key={tag} className="font-hand border border-ink/25 px-2 py-0.5 text-sm text-ink-soft">
            {tag}
          </li>
        ))}
      </ul>

      {project.video ? (
        <>
          <p className="font-hand mt-4 flex items-center gap-2 text-lg text-gi-ink">
            <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinejoin="round">
              <path d="M3 3.5 21.5 12 3.5 21Z" />
            </svg>
            {t.projects.watchVideo}
          </p>
          <button
            type="button"
            onClick={openVideo}
            className="absolute inset-0 cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-riso"
          >
            <span className="sr-only">
              {t.projects.watchVideo} — {project.title}
            </span>
          </button>
          <dialog
            ref={dialogRef}
            className="m-auto max-h-[92dvh] w-[min(94vw,44rem)] overflow-y-auto bg-transparent p-6 backdrop:bg-ink/80"
          >
            <div className="sheet grain relative p-5 md:p-7" style={{ rotate: "-0.5deg" }}>
              <span aria-hidden className="tape absolute -top-3 left-10 h-5 w-20 rotate-[-4deg] md:h-6 md:w-24" />
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="stamp font-hand absolute top-4 right-4 px-2 py-0.5 text-sm text-ink-soft"
              >
                {t.projects.close}
              </button>
              <h2 className="font-display pr-12 text-xl leading-tight tracking-[-0.02em] md:text-2xl">{t.projects.gandalModalTitle}</h2>
              <p className="mt-3 text-pretty text-ink-soft">{t.projects.gandalModalText}</p>
              <div className="mt-4 aspect-video overflow-hidden bg-ink/10">
                <iframe
                  src={GANDAL_VIDEO}
                  title={t.projects.gandalModalTitle}
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </dialog>
        </>
      ) : null}
    </li>
  );
}
