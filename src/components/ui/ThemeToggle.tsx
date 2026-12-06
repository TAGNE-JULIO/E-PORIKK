"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function ThemeToggle({ className = "", showLabel = false }: ThemeToggleProps) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Basculer le thème"
        className={`relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-ink/10 bg-paper/60 text-ink-soft opacity-70 transition-all ${className}`}
        disabled
      >
        <span className="h-4 w-4" />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Activer le mode clair" : "Activer le mode sombre"}
      title={isDark ? "Passer au mode clair" : "Passer au mode sombre"}
      className={`group relative inline-flex items-center justify-center rounded-xl border border-ink/12 bg-paper-2/80 p-2 text-ink transition-all duration-300 hover:border-gi hover:bg-paper hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gi active:scale-95 ${className}`}
    >
      <div className="relative flex h-5 w-5 items-center justify-center overflow-hidden">
        {/* Icône Soleil (pour passer en mode clair si on est dark, ou afficher en mode clair) */}
        <svg
          className={`absolute h-4 w-4 transform transition-all duration-500 ease-out ${
            isDark
              ? "rotate-90 scale-0 opacity-0"
              : "rotate-0 scale-100 opacity-100 text-orange-deep"
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="M4.93 4.93l1.41 1.41" />
          <path d="M17.66 17.66l1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="M6.34 17.66l-1.41 1.41" />
          <path d="M19.07 4.93l-1.41 1.41" />
        </svg>

        {/* Icône Lune (mode sombre) */}
        <svg
          className={`absolute h-4 w-4 transform transition-all duration-500 ease-out ${
            isDark
              ? "rotate-0 scale-100 opacity-100 text-gi"
              : "-rotate-90 scale-0 opacity-0"
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      </div>

      {showLabel && (
        <span className="ml-2 text-xs font-semibold uppercase tracking-wider text-ink-soft group-hover:text-ink">
          {isDark ? "Clair" : "Sombre"}
        </span>
      )}
    </button>
  );
}
