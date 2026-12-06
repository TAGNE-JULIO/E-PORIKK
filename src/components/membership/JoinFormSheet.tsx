import type { ReactNode } from "react";
import { JoinScribble } from "@/components/membership/JoinScribble";

/** Fiche adhésion — même esprit que clubgi-enspy.com/rejoindre */
export function JoinFormSheet({ children }: { children: ReactNode }) {
  return (
    <div
      className="sheet straighten-mobile relative mt-10 grid gap-6 p-6 sm:grid-cols-2 md:gap-7 md:p-9"
      style={{ rotate: "-0.5deg" }}
    >
      <span aria-hidden className="tape absolute -top-3 left-10 h-5 w-20 rotate-[-4deg] md:h-6 md:w-24" />
      <JoinScribble />
      {children}
    </div>
  );
}
