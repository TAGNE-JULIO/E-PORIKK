import React from "react";
import Link from "next/link";

export default function CancelPage() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-12 bg-paper">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-ink/10 p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-orange/10 text-orange flex items-center justify-center">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink font-serif mb-3">
          Don interrompu
        </h1>
        <p className="text-sm text-ink-soft/85 leading-relaxed mb-6">
          Votre démarche de don a été annulée. Aucun montant n&apos;a été débité. Vous pouvez réessayer à tout moment ou choisir une autre méthode de paiement.
        </p>

        <div className="space-y-3">
          <Link
            href="/nous-soutenir"
            className="block w-full py-2.5 px-4 rounded-xl bg-orange hover:bg-orange-deep text-white text-sm font-semibold transition-colors shadow-sm"
          >
            Réessayer sur la page de soutien
          </Link>
          <Link
            href="/"
            className="block w-full py-2.5 px-4 rounded-xl border border-ink/15 hover:bg-paper text-ink text-sm font-semibold transition-colors"
          >
            Retourner à l&apos;accueil
          </Link>
        </div>
      </div>
    </section>
  );
}
