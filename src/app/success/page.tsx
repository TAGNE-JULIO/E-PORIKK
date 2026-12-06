"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams?.get("session_id");

  return (
    <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-ink/10 p-8 text-center">
      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gi/10 text-gi flex items-center justify-center">
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-ink font-serif mb-3">
        Merci pour votre don !
      </h1>
      <p className="text-sm text-ink-soft/85 leading-relaxed mb-6">
        Votre contribution a été enregistrée avec succès. Grâce à votre générosité, E‑PORIKK continue de faire grandir l&apos;excellence académique et technologique.
      </p>

      {sessionId && (
        <div className="bg-paper rounded-lg p-3 text-xs text-ink-soft/80 font-mono mb-6 break-all">
          Référence : <span className="font-semibold text-ink">{sessionId}</span>
        </div>
      )}

      <div className="space-y-3">
        <Link
          href="/"
          className="block w-full py-2.5 px-4 rounded-xl bg-ink hover:bg-ink-soft text-paper text-sm font-semibold transition-colors"
        >
          Retourner à l&apos;accueil
        </Link>
        <Link
          href="/nous-soutenir"
          className="block w-full py-2.5 px-4 rounded-xl border border-ink/15 hover:bg-paper text-ink text-sm font-semibold transition-colors"
        >
          Faire un autre don
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-12 bg-paper">
      <Suspense fallback={<div className="text-sm text-ink-soft">Chargement de la confirmation…</div>}>
        <SuccessContent />
      </Suspense>
    </section>
  );
}
