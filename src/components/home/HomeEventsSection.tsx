"use client";

import React from "react";
import Link from "next/link";
import { associationEvents } from "@/lib/events";
import { IconPin } from "@/components/ui/ContactIcons";

/** Couleur de badge selon la catégorie */
function categoryColor(categoryLabel: string) {
  const c = categoryLabel.toLowerCase();
  if (c.includes("cultur") || c.includes("fête")) return "bg-orange/10 text-orange-deep dark:text-orange border-orange/20";
  if (c.includes("académ") || c.includes("formation") || c.includes("atelier")) return "bg-gi/10 text-gi-deep dark:text-gi border-gi/20";
  if (c.includes("assem") || c.includes("ag ") || c.includes("bureau")) return "bg-ndop-indigo/10 text-ndop-indigo dark:text-ndop-indigo-light border-ndop-indigo/20";
  if (c.includes("sport") || c.includes("loisir")) return "bg-marker/20 text-gi-ink border-marker/30";
  return "bg-ink/5 text-ink-soft border-ink/10";
}

/** Icône catégorie */
function CategoryIcon({ label }: { label: string }) {
  const c = label.toLowerCase();
  if (c.includes("cultur") || c.includes("fête")) {
    return (
      <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (c.includes("académ") || c.includes("formation")) {
    return (
      <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Carte événement vide */
function EmptyEventState() {
  return (
    <div className="col-span-2 flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink/15 bg-paper-2/50 px-8 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gi/8 text-gi-deep">
        <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" strokeLinecap="round" />
        </svg>
      </div>
      <h3 className="font-display text-lg font-bold text-ink">Aucun événement à venir</h3>
      <p className="mt-2 max-w-sm text-sm text-ink-soft">
        L'agenda est en cours de mise à jour. Revenez bientôt ou consultez tous nos événements passés.
      </p>
      <Link href="/events" className="mt-6 btn-secondary text-sm">
        Voir tous les événements →
      </Link>
    </div>
  );
}

export function HomeEventsSection() {
  const upcoming = associationEvents.filter((e) => e.isUpcoming).slice(0, 2);

  return (
    <section className="w-[95%] mx-auto py-12 sm:py-16">
      {/* En-tête de section */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gi-deep dark:text-gi uppercase tracking-wider mb-2">
            <span className="h-1 w-5 rounded-full bg-gi-deep dark:bg-gi" aria-hidden />
            Agenda &amp; Vie du Club
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-ink font-display tracking-tight">
            Prochains Grands Rendez-Vous
          </h2>
          <p className="mt-2 text-sm text-ink-soft max-w-lg">
            Ne manquez aucun événement : assemblées générales, soirées culturelles, conférences et activités sportives.
          </p>
        </div>
        <Link
          href="/events"
          className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-gi/25 bg-gi/5 px-4 py-2 text-xs font-bold text-gi-deep dark:text-gi transition-all hover:bg-gi/12 hover:border-gi/40"
        >
          <span>Calendrier complet</span>
          <span aria-hidden>→</span>
        </Link>
      </div>

      {/* Grille des événements */}
      <div className="grid gap-6 md:grid-cols-2">
        {upcoming.length === 0 ? (
          <EmptyEventState />
        ) : (
          upcoming.map((ev) => {
            const eventDate = new Date(ev.date);
            const day = eventDate.getDate().toString().padStart(2, "0");
            const month = eventDate
              .toLocaleDateString("fr-FR", { month: "short" })
              .toUpperCase();
            const year = eventDate.getFullYear();
            const colorClass = categoryColor(ev.categoryLabel);

            return (
              <article
                key={ev.id}
                className="group card-panel relative flex flex-col justify-between overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                {/* Barre colorée en haut selon catégorie */}
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-gi via-gi-deep to-transparent opacity-60 transition-opacity group-hover:opacity-100" />

                <div>
                  {/* Date + Titre */}
                  <div className="flex items-start gap-4 mb-4">
                    {/* Calendrier visuel */}
                    <div className="shrink-0 w-14 h-16 rounded-xl bg-gradient-to-b from-gi-deep to-gi text-white flex flex-col items-center justify-center text-center shadow-md">
                      <span className="text-[9px] font-bold tracking-widest opacity-85">{month}</span>
                      <span className="text-2xl font-black leading-none">{day}</span>
                      <span className="text-[9px] opacity-80">{year}</span>
                    </div>

                    <div className="flex-1 min-w-0">
                      {/* Badge catégorie */}
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold border mb-2 ${colorClass}`}
                      >
                        <CategoryIcon label={ev.categoryLabel} />
                        {ev.categoryLabel}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-ink leading-snug group-hover:text-gi-deep dark:group-hover:text-gi transition-colors">
                        {ev.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-ink-soft line-clamp-2 mb-4 leading-relaxed">
                    {ev.description}
                  </p>

                  {/* Lieu */}
                  <div className="flex items-center gap-2 text-xs text-ink-soft/90 bg-paper/70 dark:bg-paper-3/80 p-2.5 rounded-lg border border-ink/5 dark:border-white/10">
                    <IconPin className="w-3.5 h-3.5 text-gi-deep dark:text-gi shrink-0" />
                    <span className="truncate font-medium">{ev.location}</span>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-5 pt-4 border-t border-ink/8 dark:border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-ink-soft">
                    <svg className="h-3.5 w-3.5 text-gi-deep dark:text-gi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {ev.time}
                  </div>
                  <Link
                    href="/events"
                    className="inline-flex items-center gap-1 rounded-lg bg-gi-deep px-3 py-1.5 text-[11px] font-bold text-white transition-all hover:bg-gi dark:hover:text-[#07120a]"
                  >
                    Détails &amp; Inscription
                    <span aria-hidden>↗</span>
                  </Link>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Lien "s'inscrire à toutes" sous les cartes */}
      {upcoming.length > 0 && (
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 rounded-2xl border border-ink/8 dark:border-white/10 bg-paper-2 px-6 py-5">
          <div className="flex -space-x-2" suppressHydrationWarning>
            {["A", "B", "C", "D"].map((letter) => (
              <div
                key={letter}
                className="h-8 w-8 rounded-full border-2 border-paper-2 bg-gradient-to-b from-gi to-gi-deep font-display text-xs font-bold text-white flex items-center justify-center"
              >
                {letter}
              </div>
            ))}
          </div>
          <p className="text-sm text-ink-soft text-center sm:text-left">
            <span className="font-semibold text-ink">+30 membres</span> sont déjà inscrits aux prochains événements.
          </p>
          <Link href="/events" className="btn-primary text-xs py-2 px-4 ml-auto">
            S'inscrire maintenant
          </Link>
        </div>
      )}
    </section>
  );
}
