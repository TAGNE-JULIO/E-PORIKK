"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { associationEvents, EventCategory, EventItem } from "@/lib/events";
import { NdopFabricDivider } from "@/components/ui/NdopFabricDecor";
import { IconPin } from "@/components/ui/ContactIcons";

const categories: { id: EventCategory; label: string }[] = [
  { id: "all", label: "Tous les événements" },
  { id: "academique", label: "Innovation & Tech" },
  { id: "culture", label: "Culture & Tradition" },
  { id: "carriere", label: "Carrières & Stages" },
  { id: "reseautage", label: "Réseautage & Solidarité" },
];

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>("all");
  const [showPast, setShowPast] = useState(false);

  const filteredEvents = useMemo(() => {
    return associationEvents.filter((ev) => {
      const matchCat = selectedCategory === "all" || ev.category === selectedCategory;
      const matchPeriod = showPast ? true : ev.isUpcoming;
      return matchCat && matchPeriod;
    });
  }, [selectedCategory, showPast]);

  return (
    <div className="w-full">
      {/* ─── Hero Section ─── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-paper-2 via-paper to-paper py-14 sm:py-20 border-b border-ink/8">
        <div className="mx-auto w-[95%] text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-5 rounded-full text-xs font-semibold bg-gi/10 text-gi-deep dark:text-gi border border-gi/20">
            <span className="w-2 h-2 rounded-full bg-gi animate-pulse"></span>
            Agenda Officiel E-PORIKK · Plan d'Action 2026–2027
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-ink font-serif tracking-tight max-w-4xl mx-auto leading-tight">
            Plan d&apos;Action 2026/2027, Conférences &amp; Vie du Club
          </h1>

          <p className="mt-5 text-base sm:text-lg text-ink-soft max-w-2xl mx-auto leading-relaxed">
            Suivez les 5 axes du programme 2026/2027 : Projet Excellence dans les lycées, Centre de prépa de Bayangam, tournois sportifs inter-associations, Conférence des jeunes entrepreneurs et banque de stages académiques.
          </p>

          {/* Impact Stats */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div className="card-panel p-4 text-center">
              <span className="block text-2xl sm:text-3xl font-extrabold text-gi-deep dark:text-gi">5</span>
              <span className="text-xs text-ink-soft font-medium uppercase tracking-wider">Axes d&apos;action</span>
            </div>
            <div className="card-panel p-4 text-center">
              <span className="block text-2xl sm:text-3xl font-extrabold text-gi-deep dark:text-gi">5</span>
              <span className="text-xs text-ink-soft font-medium uppercase tracking-wider">Groupements Koung-Khi</span>
            </div>
            <div className="card-panel p-4 text-center">
              <span className="block text-2xl sm:text-3xl font-extrabold text-gi-deep dark:text-gi">100%</span>
              <span className="text-xs text-ink-soft font-medium uppercase tracking-wider">Retours stages 2026</span>
            </div>
            <div className="card-panel p-4 text-center">
              <span className="block text-2xl sm:text-3xl font-extrabold text-gi-deep dark:text-gi">6</span>
              <span className="text-xs text-ink-soft font-medium uppercase tracking-wider">Priorités du mandat</span>
            </div>
          </div>
        </div>
      </section>

      <NdopFabricDivider />

      {/* ─── Main Content ─── */}
      <section className="w-[95%] mx-auto py-12 sm:py-16">
        {/* Filters and Toggle */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10 pb-6 border-b border-ink/10">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? "bg-gi-deep text-white shadow-md shadow-gi-deep/20 scale-102"
                    : "bg-paper-2 hover:bg-ink/5 text-ink-soft border border-ink/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-ink cursor-pointer select-none self-start md:self-auto">
            <input
              type="checkbox"
              checked={showPast}
              onChange={(e) => setShowPast(e.target.checked)}
              className="rounded border-ink/20 text-gi-deep focus:ring-gi-deep"
            />
            <span>Inclure les événements passés</span>
          </label>
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div className="card-panel p-12 text-center text-ink-soft max-w-lg mx-auto">
            <p className="text-lg font-semibold text-ink mb-2">Aucun événement trouvé dans cette catégorie.</p>
            <p className="text-sm">Sélectionnez une autre catégorie ou activez l'affichage des éditions passées.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            {filteredEvents.map((ev: EventItem) => {
              const eventDate = new Date(ev.date);
              const day = eventDate.getDate().toString().padStart(2, "0");
              const month = eventDate.toLocaleDateString("fr-FR", { month: "short" }).toUpperCase();
              const year = eventDate.getFullYear();

              return (
                <article
                  key={ev.id}
                  className={`card-panel overflow-hidden border transition-all duration-300 hover:shadow-xl hover:border-gi-deep/30 flex flex-col justify-between ${
                    !ev.isUpcoming ? "opacity-75 bg-paper/60" : "bg-paper-2"
                  }`}
                >
                  <div className="p-6 sm:p-7">
                    {/* Header with Date Badge & Category */}
                    <div className="flex items-start gap-4 mb-4">
                      {/* Big Calendar Badge */}
                      <div className="shrink-0 w-16 h-18 rounded-2xl bg-white dark:bg-paper-3 border border-ink/10 dark:border-white/10 shadow-sm flex flex-col items-center justify-center text-center p-2">
                        <span className="text-[10px] font-bold text-gi-deep dark:text-gi tracking-widest">{month}</span>
                        <span className="text-2xl font-black text-ink leading-none">{day}</span>
                        <span className="text-[10px] font-medium text-ink-soft">{year}</span>
                      </div>

                      {/* Title & Badge */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-gi/10 text-gi-deep dark:text-gi border border-gi/15">
                            {ev.categoryLabel}
                          </span>
                          {!ev.isUpcoming && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-ink/10 text-ink-soft">
                              Terminé
                            </span>
                          )}
                        </div>
                        <h2 className="text-lg sm:text-xl font-bold text-ink leading-snug hover:text-gi-deep dark:hover:text-gi transition-colors">
                          {ev.title}
                        </h2>
                      </div>
                    </div>

                    {/* Metadata line (Hour, Location) */}
                    <div className="space-y-1.5 text-xs text-ink-soft mb-4 bg-paper/80 dark:bg-paper-3/70 p-3 rounded-xl border border-ink/5 dark:border-white/10">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-gi-deep dark:text-gi shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{ev.time}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <IconPin className="w-4 h-4 text-gi-deep dark:text-gi shrink-0 mt-0.5" />
                        <span>{ev.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-ink-soft/90 leading-relaxed mb-4">
                      {ev.description}
                    </p>

                    {/* Key Highlights */}
                    {ev.highlights && ev.highlights.length > 0 && (
                      <ul className="mb-4 space-y-1">
                        {ev.highlights.map((h, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-ink-soft">
                            <span className="w-1.5 h-1.5 rounded-full bg-gi-deep dark:bg-gi shrink-0"></span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Speakers if any */}
                    {ev.speakers && ev.speakers.length > 0 && (
                      <div className="pt-3 border-t border-ink/8 text-xs text-ink-soft">
                        <span className="font-semibold text-ink">Intervenants : </span>
                        <span>{ev.speakers.join(", ")}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Footer / Action */}
                  <div className="px-6 py-4 bg-paper/90 dark:bg-paper-3/60 border-t border-ink/8 dark:border-white/10 flex items-center justify-between">
                    {ev.seatsAvailable ? (
                      <span className="text-xs font-medium text-gi-deep dark:text-gi">
                        🔥 {ev.seatsAvailable} places disponibles
                      </span>
                    ) : (
                      <span className="text-xs text-ink-soft">Événement ouvert aux membres</span>
                    )}

                    {ev.isUpcoming ? (
                      <Link
                        href={`https://wa.me/237600000000?text=${encodeURIComponent(
                          `Bonjour E-PORIKK, je souhaite m'inscrire à l'événement : ${ev.title}`
                        )}`}
                        target="_blank"
                        className="btn-primary text-xs py-2 px-3.5 inline-flex items-center gap-1.5 shadow-sm"
                      >
                        <span>Participer</span>
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </Link>
                    ) : (
                      <span className="text-xs font-semibold text-ink-soft">Archive publique</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* ─── Call to Host an Event / Propose a workshop ─── */}
        <div className="mt-16 card-panel bg-paper-2 border border-gi/20 p-8 sm:p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gi-deep text-white mb-3 inline-block">
              Partenariats & Diaspora
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-ink font-serif mb-2">
              Vous êtes diplômé ou entreprise et souhaitez animer une session ?
            </h3>
            <p className="text-sm text-ink-soft leading-relaxed">
              L'E-PORIKK accueille tout au long de l'année des conférences d'ingénierie, des ateliers pratiques et des sessions de mentorat organisés par des professionnels passionnés.
            </p>
          </div>

          <Link
            href="/contact"
            className="btn-primary shrink-0 py-3 px-6 text-sm font-semibold shadow-md"
          >
            Proposer une intervention
          </Link>
        </div>
      </section>
    </div>
  );
}
