"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { TornEdge } from "@/components/ui/TornEdge";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { useLocale } from "@/context/LocaleContext";
import { useHasAccessToken } from "@/hooks/useClientStorage";

const navItems = [
  { href: "/", key: "home" as const },
  { href: "/a-propos", key: "about" as const },
  { href: "/a-propos#bureau", key: "board" as const },
  { href: "/projets", key: "projects" as const },
  { href: "/goodies", key: "goodies" as const },
  { href: "/nous-soutenir", key: "support" as const },
  { href: "/events", key: "events" as const },
  { href: "/contact", key: "contact" as const },
];

/** Barre de progression de défilement en haut de page */
function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const scrollHeight = doc.scrollHeight - doc.clientHeight;
      setProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-gi via-gi-deep to-orange transition-all duration-100 will-change-transform"
      style={{ width: `${progress}%` }}
      role="progressbar"
      aria-hidden
    />
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loggedIn = useHasAccessToken();
  const menuRef = useRef<HTMLDivElement>(null);

  /* Fermer menu mobile au changement de route */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Détecter scroll pour ombre renforcée */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Fermer le menu au clic extérieur */
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <header className="sticky top-0 z-nav">
      <div
        ref={menuRef}
        className={`relative border-b border-ink/8 dark:border-white/10 bg-paper-2/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled
            ? "shadow-[0_12px_40px_-20px_color-mix(in_oklab,var(--gi-deep)_35%,transparent)]"
            : "shadow-[0_4px_20px_-12px_color-mix(in_oklab,var(--gi-deep)_15%,transparent)]"
        }`}
      >
        {/* Barre de progression */}
        <ScrollProgressBar />

        <div className="relative mx-auto flex w-[95%] items-center gap-3 py-2.5 sm:px-2 md:gap-5 md:py-3">
          {/* Logo + Nom */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-riso sm:gap-3"
          >
            <BrandLogo variant="header" className="!h-10 !w-auto sm:!h-12 md:!h-14" />
            <div className="flex flex-col justify-center">
              <span className="font-serif text-xl font-black leading-none tracking-tight text-gi-deep dark:text-gi transition-colors group-hover:text-gi sm:text-2xl md:text-3xl">
                E-PORIKK
              </span>
              {/* <span className="mt-0.5 hidden text-[10px] font-semibold uppercase tracking-wider text-ink-soft/80 sm:block">
                Polytechniciens Originaires du Koung-Khi
              </span> */}
            </div>
            <span className="sr-only">
              {t.brand} — {t.brandFull}
            </span>
          </Link>

          {/* Navigation principale (desktop) */}
          <nav aria-label="Navigation principale" className="hidden flex-1 justify-center xl:flex">
            <ul className="flex items-center gap-0.5">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href.split("#")[0]);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`group relative inline-block px-3 py-1.5 text-base transition-colors hover:text-gi-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-riso ${
                        isActive ? "marker-hit font-bold text-gi-ink" : "font-medium text-ink"
                      }`}
                    >
                      {t.nav[item.key]}
                      {/* Soulignement animé au survol */}
                      <span
                        className={`absolute bottom-0 left-3 right-3 h-0.5 origin-left scale-x-0 rounded-full bg-gi transition-transform duration-200 group-hover:scale-x-100 ${
                          isActive ? "scale-x-100 bg-orange" : ""
                        }`}
                        aria-hidden
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions droite */}
          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {/* Mode clair / sombre */}
            <ThemeToggle />

            {/* Switcher langue */}
            <div className="stamp hidden items-center text-ink-soft sm:flex">
              {(["fr", "en"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  aria-pressed={locale === lang}
                  lang={lang}
                  onClick={() => setLocale(lang)}
                  className={`font-hand px-2 py-0.5 text-sm uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-riso ${
                    locale === lang ? "bg-gi-deep text-white dark:bg-gi dark:text-[#07120a]" : "hover:text-ink"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* Bouton Espace Membre / Connexion */}
            {loggedIn ? (
              <Link
                href="/espace-membre"
                className="flex items-center gap-1.5 rounded-xl bg-gi px-3 py-1.5 text-xs font-bold text-[#07120a] shadow transition-all hover:bg-gi-deep hover:text-white sm:px-4 sm:py-2 sm:text-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                Mon Espace
              </Link>
            ) : (
              <>
                <Link
                  href="/connexion"
                  className="hidden text-[0.9rem] font-medium text-ink transition-colors hover:text-gi-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-riso md:inline-block"
                >
                  {t.nav.login}
                </Link>
                <Link href="/rejoindre" className="btn-primary hidden sm:inline-flex">
                  {t.nav.join}
                </Link>
              </>
            )}

            {/* Bouton hamburger (mobile) */}
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setOpen((v) => !v)}
              className="stamp flex h-9 w-9 flex-col items-center justify-center gap-1.5 text-ink transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-riso xl:hidden"
            >
              <span
                aria-hidden
                className={`block h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                aria-hidden
                className={`block h-0.5 w-5 rounded-full bg-current transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                aria-hidden
                className={`block h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        <nav
          id="site-menu"
          aria-label="Navigation mobile"
          className={`overflow-hidden border-t border-ink/8 transition-all duration-300 ease-out xl:hidden ${
            open ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-1 px-4 py-3 sm:px-6">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href.split("#")[0]);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-gi/10 font-bold text-gi-deep dark:text-gi"
                        : "text-ink hover:bg-ink/5"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-gi-deep dark:bg-gi" aria-hidden />
                    )}
                    {t.nav[item.key]}
                  </Link>
                </li>
              );
            })}

            {/* Contrôles mobiles : thème & langue */}
            <li className="flex items-center justify-between gap-3 pt-2 pb-1">
              <span className="text-xs font-semibold text-ink-soft">Apparence & Langue</span>
              <div className="flex items-center gap-2">
                <ThemeToggle showLabel={false} />
                <div className="stamp flex items-center text-ink-soft">
                  {(["fr", "en"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      aria-pressed={locale === lang}
                      lang={lang}
                      onClick={() => setLocale(lang)}
                      className={`font-hand px-2 py-0.5 text-xs uppercase transition-colors ${
                        locale === lang ? "bg-gi-deep text-white dark:bg-gi dark:text-[#07120a] font-bold" : "hover:text-ink"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </li>

            {/* Séparateur */}
            <li className="my-1 h-px bg-ink/8" role="separator" />

            {loggedIn ? (
              <li>
                <Link
                  href="/espace-membre"
                  className="mt-1 flex items-center gap-2 rounded-xl bg-gi/15 px-3 py-2.5 text-sm font-bold text-gi-deep dark:text-gi hover:bg-gi/25"
                  onClick={() => setOpen(false)}
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" aria-hidden />
                  Mon Espace Membre
                </Link>
              </li>
            ) : (
              <>
                <li>
                  <Link
                    href="/connexion"
                    className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-ink/5"
                    onClick={() => setOpen(false)}
                  >
                    {t.nav.login}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/rejoindre"
                    className="btn-primary mt-1 block text-center"
                    onClick={() => setOpen(false)}
                  >
                    {t.nav.join}
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
      <TornEdge />
    </header>
  );
}
