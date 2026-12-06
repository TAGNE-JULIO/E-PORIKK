import type { Metadata } from "next";
import { SupportSection } from "@/components/sections/SupportSection";

export const metadata: Metadata = {
  title: "Nous soutenir — E‑PORIKK",
  description: "Contribuez aux projets, bourses et actions culturelles d'E‑PORIKK. Soutenez l'excellence polytechnique du Koung‑Khi.",
};

export default function SupportPage() {
  return <SupportSection />;
}
