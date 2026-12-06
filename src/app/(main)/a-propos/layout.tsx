import type { Metadata } from "next";
import "./about-page.css";

export const metadata: Metadata = {
  title: "À propos · E-PORIKK",
  description:
    "Histoire, mission, vision, valeurs et direction d'E-PORIKK — étudiants polytechniciens du Koung-Khi.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
