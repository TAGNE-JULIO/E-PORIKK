"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function MobileMoneyContent() {
  const searchParams = useSearchParams();
  const tier = searchParams?.get("tier") || "don";
  const amountParam = Number(searchParams?.get("amount") || 0);
  const operatorParam = searchParams?.get("operator") as "orange" | "mtn" | null;
  const amountFcfa = amountParam ? amountParam.toLocaleString("fr-FR") : "5 000";

  const [operator, setOperator] = useState<"orange" | "mtn">(operatorParam === "mtn" ? "mtn" : "orange");
  const [senderPhone, setSenderPhone] = useState("");
  const [txId, setTxId] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (operatorParam === "mtn" || operatorParam === "orange") {
      setOperator(operatorParam);
    }
  }, [operatorParam]);

  const orangeNumber = "+237 690 00 00 00";
  const mtnNumber = "+237 670 00 00 00";
  const activeNumber = operator === "orange" ? orangeNumber : mtnNumber;
  const rawNumber = activeNumber.replace(/\s+/g, "");
  const activeAccount = "Trésorerie E-PORIKK";

  const currentAmount = amountParam || 5000;
  const ussdCode =
    operator === "orange"
      ? `#150*1*1*${rawNumber}*${currentAmount}#`
      : `*126*1*1*${rawNumber}*${currentAmount}#`;

  const handleCopy = (text: string) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Bonjour le bureau E-PORIKK, je viens d'effectuer un don par Mobile Money :\n- Montant : ${amountFcfa} FCFA\n- Motif : ${tier.toUpperCase()}\n- Opérateur : ${
      operator === "orange" ? "Orange Money" : "MTN MoMo"
    }\n- Mon Téléphone : ${senderPhone || "Non renseigné"}\n- Référence/TxID : ${txId || "En attente"}\nMerci de confirmer la réception.`
  );

  return (
    <div className="max-w-xl w-full bg-white rounded-3xl shadow-xl border border-ink/10 p-6 sm:p-10 text-center">
      {/* Icon & Badge */}
      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gi/10 text-gi-deep flex items-center justify-center">
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      </div>

      <div className="inline-flex items-center gap-2 px-3 py-1 mb-2 rounded-full text-xs font-semibold bg-gi/10 text-gi-deep border border-gi/20">
        Paiement Mobile Money Direct · Cameroun
      </div>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-ink font-serif mb-2">
        Règlement de votre don
      </h1>

      {/* Amount Box */}
      <div className="p-4 my-4 rounded-2xl bg-paper-2 border border-ink/10">
        <span className="text-xs text-ink-soft uppercase font-semibold block">Montant du don</span>
        <span className="text-3xl sm:text-4xl font-black text-gi-deep">{amountFcfa} FCFA</span>
        <span className="text-xs text-ink-soft block mt-0.5 font-medium">Fonds de solidarité &amp; excellence</span>
      </div>

      {/* Operator Selection */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          type="button"
          onClick={() => setOperator("orange")}
          className={`p-3.5 rounded-2xl border text-sm font-bold flex items-center justify-center gap-2.5 transition-all ${
            operator === "orange"
              ? "border-[#FF6600] bg-[#FF6600]/10 text-ink shadow-sm ring-2 ring-[#FF6600]/40"
              : "border-ink/15 hover:bg-paper text-ink-soft"
          }`}
        >
          <span className="w-3.5 h-3.5 rounded-full bg-[#FF6600]" />
          <span>Orange Money</span>
        </button>

        <button
          type="button"
          onClick={() => setOperator("mtn")}
          className={`p-3.5 rounded-2xl border text-sm font-bold flex items-center justify-center gap-2.5 transition-all ${
            operator === "mtn"
              ? "border-[#FFCC00] bg-[#FFCC00]/15 text-ink shadow-sm ring-2 ring-[#FFCC00]/40"
              : "border-ink/15 hover:bg-paper text-ink-soft"
          }`}
        >
          <span className="w-3.5 h-3.5 rounded-full bg-[#FFCC00]" />
          <span>MTN MoMo</span>
        </button>
      </div>

      {/* Step by Step Details */}
      <div className="bg-paper p-5 rounded-2xl border border-ink/10 text-left text-xs sm:text-sm space-y-3 mb-6">
        <div className="flex justify-between items-center pb-2 border-b border-ink/10">
          <span className="text-ink-soft">Bénéficiaire officiel :</span>
          <span className="font-bold text-ink">{activeAccount}</span>
        </div>

        <div className="flex justify-between items-center pb-2 border-b border-ink/10">
          <span className="text-ink-soft">Numéro de transfert :</span>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-gi-deep text-sm select-all">{activeNumber}</span>
            <button
              type="button"
              onClick={() => handleCopy(rawNumber)}
              className="px-2.5 py-1 rounded-lg text-xs font-bold bg-gi/10 text-gi-deep hover:bg-gi/20 active:scale-95 transition-all"
            >
              {copied ? "✓ Copié !" : "Copier"}
            </button>
          </div>
        </div>

        <div className="pt-1">
          <span className="text-xs text-ink-soft block mb-1.5 font-medium">Code direct pour votre téléphone :</span>
          <div className="flex items-center justify-between gap-2 p-2.5 bg-white rounded-xl border border-ink/10 font-mono font-bold text-ink text-xs sm:text-sm">
            <span className="select-all truncate">{ussdCode}</span>
            <a
              href={`tel:${encodeURIComponent(ussdCode)}`}
              className="px-3 py-1 rounded-lg text-xs font-bold bg-gi-deep text-white hover:bg-gi shrink-0 transition-colors"
            >
              Composer
            </a>
          </div>
        </div>
      </div>

      {/* Confirmation & Notification Box */}
      {!confirmed ? (
        <div className="space-y-4 mb-6 text-left">
          <p className="text-xs text-ink-soft/90 leading-relaxed">
            Une fois le transfert effectué, saisissez vos coordonnées ci-dessous pour recevoir votre reçu officiel de l'association :
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">
                Votre numéro de téléphone
              </label>
              <input
                type="tel"
                placeholder="690..."
                value={senderPhone}
                onChange={(e) => setSenderPhone(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-ink/15 focus:border-gi-deep outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">
                ID de transaction (SMS reçu)
              </label>
              <input
                type="text"
                placeholder="Ex: MP260..."
                value={txId}
                onChange={(e) => setTxId(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-ink/15 focus:border-gi-deep outline-none"
              />
            </div>
          </div>

          <a
            href={`https://wa.me/237600000000?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            onClick={() => setConfirmed(true)}
            className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md active:scale-98"
          >
            <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.072.376-.043.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.043.073.043.419-.101.824z" />
            </svg>
            <span>Confirmer &amp; notifier la trésorerie par WhatsApp</span>
          </a>
        </div>
      ) : (
        <div className="p-5 mb-6 rounded-2xl bg-gi/10 text-gi-deep text-sm font-semibold space-y-2">
          <p className="font-bold">✓ Notification transmise à la trésorerie E-PORIKK !</p>
          <p className="text-xs text-ink-soft">Votre reçu d'adhésion / don vous sera délivré dès vérification du transfert.</p>
        </div>
      )}

      {/* Return link */}
      <div className="pt-3 border-t border-ink/10">
        <Link
          href="/"
          className="text-xs text-ink-soft hover:text-gi-deep font-semibold transition-colors"
        >
          ← Retourner à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}

export default function MobileMoneyCheckoutPage() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[85vh] px-4 py-12 bg-paper">
      <Suspense fallback={<div className="text-sm text-ink-soft">Chargement du module Mobile Money…</div>}>
        <MobileMoneyContent />
      </Suspense>
    </section>
  );
}
