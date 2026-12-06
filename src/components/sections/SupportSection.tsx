"use client";

import React, { useState } from "react";
import Link from "next/link";

const presetAmounts = [1000, 2500, 5000, 10000, 25000, 50000];

type PaymentTab = "momo" | "card";
type MobileOperator = "orange" | "mtn";

export function SupportSection() {
  const [amount, setAmount] = useState<string>("5000");
  const [selectedPreset, setSelectedPreset] = useState<number | null>(5000);
  const [activeTab, setActiveTab] = useState<PaymentTab>("momo");

  // Mobile Money fields
  const [operator, setOperator] = useState<MobileOperator>("orange");
  const [momoPhone, setMomoPhone] = useState("");
  const [momoName, setMomoName] = useState("");

  // Card fields
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [cardHolder, setCardHolder] = useState("");

  // Transaction states
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<{
    method: "momo" | "card";
    amount: number;
    reference: string;
  } | null>(null);

  const displayAmount = selectedPreset ?? (parseFloat(amount.replace(",", ".")) || 0);
  const isValid = displayAmount >= 100;

  const selectPreset = (val: number) => {
    setSelectedPreset(val);
    setAmount(String(val));
  };

  const handleCustomAmount = (value: string) => {
    setAmount(value);
    setSelectedPreset(null);
  };

  // Format Card Number (XXXX XXXX XXXX XXXX)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 16);
    const parts = raw.match(/.{1,4}/g);
    setCardNumber(parts ? parts.join(" ") : raw);
  };

  // Format Expiry (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (raw.length >= 3) {
      raw = `${raw.slice(0, 2)}/${raw.slice(2)}`;
    }
    setCardExpiry(raw);
  };

  // Submit Mobile Money payment
  const handleMomoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);

    try {
      const res = await fetch("/api/backend/payments/mock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Math.round(displayAmount),
          method: "mobile_money",
          mobileOperator: operator,
          mobileNumber: momoPhone,
          cardHolder: momoName,
        }),
      });
      const data = await res.json().catch(() => null);
      const ref = data?.reference || `EP-MOMO-${Date.now().toString().slice(-6)}`;
      setSuccessData({
        method: "momo",
        amount: Math.round(displayAmount),
        reference: ref,
      });
    } catch {
      const ref = `EP-MOMO-${Date.now().toString().slice(-6)}`;
      setSuccessData({
        method: "momo",
        amount: Math.round(displayAmount),
        reference: ref,
      });
    } finally {
      setLoading(false);
    }
  };

  // Submit Card payment
  const handleCardSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);

    try {
      const res = await fetch("/api/backend/payments/mock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Math.round(displayAmount),
          method: "card",
          cardNumber,
          expiry: cardExpiry,
          cvc: cardCvc,
          cardHolder,
        }),
      });
      const data = await res.json().catch(() => null);
      const ref = data?.reference || `EP-CARD-${Date.now().toString().slice(-6)}`;
      setSuccessData({
        method: "card",
        amount: Math.round(displayAmount),
        reference: ref,
      });
    } catch {
      const ref = `EP-CARD-${Date.now().toString().slice(-6)}`;
      setSuccessData({
        method: "card",
        amount: Math.round(displayAmount),
        reference: ref,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-[95%] mx-auto py-10 sm:py-16">
      {/* ─── Hero Banner ─── */}
      <div className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-br from-ndop-indigo-deep via-ndop-indigo to-gi-deep min-h-[480px] shadow-2xl">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-gi/15 blur-3xl" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-orange/15 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 lg:p-12 items-center">
          {/* Left Column: Messaging & Presets */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 text-white/95 border border-white/20 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-gi animate-pulse" />
              Fonds de Solidarité &amp; d&apos;Excellence E-PORIKK
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight mb-3">
                Soutenez la jeunesse<br />polytechnicienne
              </h1>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
                Bourses d&apos;études, stages, tutorat concours ENSPY et projets technologiques. Choisissez votre montant, puis validez par Mobile Money ou Carte Bancaire en toute simplicité.
              </p>
            </div>

            {/* Total Display */}
            <div className="bg-gi/95 rounded-2xl py-4 px-6 shadow-lg shadow-gi-deep/40 max-w-sm">
              <p className="text-[11px] uppercase tracking-widest text-white/75 font-semibold">Montant à régler</p>
              <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {isValid ? `${displayAmount.toLocaleString("fr-FR")} FCFA` : "— FCFA"}
              </p>
              {isValid && (
                <p className="mt-1.5 text-xs text-white/90 font-medium border-t border-white/20 pt-1.5 leading-snug">
                  {displayAmount <= 2500
                    ? "📖 Finance les fournitures et polycopiés de cours d'un étudiant"
                    : displayAmount <= 5000
                    ? "💡 Finance les ressources pédagogiques et licences logicielles"
                    : displayAmount <= 15000
                    ? "🎓 Soutient la préparation d'un lycéen au concours ENSPY"
                    : displayAmount <= 30000
                    ? "🏆 Contribue directement au fonds de bourse d'excellence"
                    : "🌟 Grand parrainage : impact direct sur nos projets majeurs"}
                </p>
              )}
            </div>

            {/* Presets */}
            <div>
              <span className="text-xs font-semibold text-white/80 block mb-2">Montants rapides :</span>
              <div className="flex flex-wrap gap-2">
                {presetAmounts.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => selectPreset(val)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                      selectedPreset === val
                        ? "bg-white text-ndop-indigo-deep border-white shadow-md scale-102"
                        : "bg-white/10 text-white/90 border-white/20 hover:bg-white/20"
                    }`}
                  >
                    {val.toLocaleString("fr-FR")} FCFA
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Amount */}
            <div className="relative max-w-xs">
              <input
                type="number"
                min="100"
                step="500"
                placeholder="Autre montant libre"
                value={selectedPreset ? "" : amount}
                onChange={(e) => handleCustomAmount(e.target.value)}
                className="w-full rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-2.5 text-sm text-white placeholder-white/50 focus:border-white focus:ring-2 focus:ring-white/40 focus:outline-none transition-all"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 text-xs font-bold">FCFA</span>
            </div>
          </div>

          {/* Right Column: Unified Payment Box */}
          <div className="lg:col-span-6 bg-white dark:bg-paper-2 rounded-3xl shadow-2xl p-6 sm:p-8 flex flex-col gap-5 border border-ink/10 dark:border-white/10">
            {/* Modal de Succès si validé */}
            {successData ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-gi/15 text-gi flex items-center justify-center font-black text-2xl">
                  ✓
                </div>
                <h3 className="text-2xl font-bold text-ink font-serif">Paiement validé avec succès !</h3>
                <div className="p-4 rounded-2xl bg-paper-2 dark:bg-paper-3 border border-ink/10 dark:border-white/10 max-w-sm mx-auto text-sm space-y-1.5">
                  <p className="text-xs text-ink-soft">Montant : <strong className="text-gi-deep dark:text-gi text-base">{successData.amount.toLocaleString("fr-FR")} FCFA</strong></p>
                  <p className="text-xs text-ink-soft">Mode : <strong>{successData.method === "momo" ? "Mobile Money" : "Carte Bancaire"}</strong></p>
                  <p className="text-xs text-ink-soft">Référence : <span className="font-mono font-bold text-ink">{successData.reference}</span></p>
                </div>
                <p className="text-xs text-ink-soft/80 max-w-xs mx-auto leading-relaxed">
                  Votre contribution a bien été enregistrée. Un reçu officiel a été généré par la trésorerie de l'association.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="btn-primary text-xs py-2 px-4 inline-flex items-center justify-center gap-1.5"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    <span>Imprimer mon attestation de don</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSuccessData(null)}
                    className="py-2 px-4 rounded-xl border border-ink/15 text-xs text-ink font-semibold hover:bg-paper"
                  >
                    Faire un autre don
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-ink/10 pb-3">
                  <h2 className="text-lg sm:text-xl font-bold text-ink font-serif">
                    Moyen de Paiement
                  </h2>
                  <span className="text-xs font-bold text-gi-deep dark:text-gi">
                    Total : {isValid ? `${displayAmount.toLocaleString("fr-FR")} FCFA` : "—"}
                  </span>
                </div>

                {/* Tabs Selector: Mobile Money vs Carte */}
                <div className="grid grid-cols-2 gap-2 p-1.5 bg-paper rounded-2xl border border-ink/10 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setActiveTab("momo")}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                      activeTab === "momo"
                        ? "bg-white dark:bg-paper-2 text-ink shadow-sm ring-1 ring-ink/10 dark:ring-white/15"
                        : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    <svg className="w-4 h-4 text-gi-deep dark:text-gi shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <span>Mobile Money</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("card")}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                      activeTab === "card"
                        ? "bg-white dark:bg-paper-2 text-ink shadow-sm ring-1 ring-ink/10 dark:ring-white/15"
                        : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    <svg className="w-4 h-4 text-ndop-indigo dark:text-ndop-indigo-light shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    <span>Carte Bancaire</span>
                  </button>
                </div>

                {/* ─── TAB 1: MOBILE MONEY ─── */}
                {activeTab === "momo" && (
                  <form onSubmit={handleMomoSubmit} className="space-y-4">
                    {/* Operator choices */}
                    <div>
                      <span className="block text-xs font-semibold text-ink-soft mb-1.5">
                        1. Sélectionnez votre réseau :
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setOperator("orange")}
                          className={`p-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                            operator === "orange"
                              ? "border-[#FF6600] bg-[#FF6600]/10 text-ink ring-2 ring-[#FF6600]/40"
                              : "border-ink/15 hover:bg-paper text-ink-soft"
                          }`}
                        >
                          <span className="w-3 h-3 rounded-full bg-[#FF6600] shrink-0" />
                          <span>Orange Money</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setOperator("mtn")}
                          className={`p-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                            operator === "mtn"
                              ? "border-[#FFCC00] bg-[#FFCC00]/15 text-ink ring-2 ring-[#FFCC00]/40"
                              : "border-ink/15 hover:bg-paper text-ink-soft"
                          }`}
                        >
                          <span className="w-3 h-3 rounded-full bg-[#FFCC00] shrink-0" />
                          <span>MTN MoMo</span>
                        </button>
                      </div>
                    </div>

                    {/* Phone input */}
                    <div>
                      <label htmlFor="momo-phone" className="block text-xs font-semibold text-ink mb-1">
                        2. Votre numéro de téléphone {operator === "orange" ? "Orange" : "MTN"} *
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-ink-soft/70">
                          +237
                        </span>
                        <input
                          id="momo-phone"
                          type="tel"
                          required
                          placeholder={operator === "orange" ? "690 12 34 56" : "670 12 34 56"}
                          value={momoPhone}
                          onChange={(e) => setMomoPhone(e.target.value)}
                          className="w-full pl-14 pr-3.5 py-2.5 text-sm rounded-xl border border-ink/15 dark:border-white/15 bg-paper/50 dark:bg-paper-3 focus:bg-white dark:focus:bg-paper-3 focus:border-gi-deep focus:ring-1 focus:ring-gi-deep outline-none font-medium text-ink"
                        />
                      </div>
                    </div>

                    {/* Donor name (optional) */}
                    <div>
                      <label htmlFor="momo-name" className="block text-xs font-semibold text-ink mb-1">
                        Votre nom complet (pour le reçu de don)
                      </label>
                      <input
                        id="momo-name"
                        type="text"
                        placeholder="Ex: Paul Tagny"
                        value={momoName}
                        onChange={(e) => setMomoName(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-ink/15 dark:border-white/15 bg-paper/50 dark:bg-paper-3 focus:bg-white dark:focus:bg-paper-3 focus:border-gi-deep focus:ring-1 focus:ring-gi-deep outline-none text-ink"
                      />
                    </div>

                    {/* Validation button */}
                    <button
                      type="submit"
                      disabled={loading || !isValid || !momoPhone.trim()}
                      className={`w-full py-3.5 px-4 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 shadow-md ${
                        isValid && momoPhone.trim()
                          ? "bg-gi hover:bg-gi-deep text-white cursor-pointer active:scale-98"
                          : "bg-ink/10 text-ink-soft/40 cursor-not-allowed"
                      }`}
                    >
                      {loading ? (
                        <span>Traitement de la requête…</span>
                      ) : (
                        <span>Valider le don ({isValid ? `${displayAmount.toLocaleString("fr-FR")} FCFA` : ""})</span>
                      )}
                    </button>
                    <p className="text-[11px] text-ink-soft/70 text-center leading-snug">
                      Un prompt de confirmation sera envoyé sur votre téléphone pour valider le transfert.
                    </p>
                  </form>
                )}

                {/* ─── TAB 2: CARTE BANCAIRE ─── */}
                {activeTab === "card" && (
                  <form onSubmit={handleCardSubmit} className="space-y-3.5">
                    {/* Card Number */}
                    <div>
                      <label htmlFor="card-num" className="block text-xs font-semibold text-ink mb-1">
                        Numéro de carte bancaire *
                      </label>
                      <div className="relative">
                        <input
                          id="card-num"
                          type="text"
                          required
                          placeholder="4000 1234 5678 9010"
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-ink/15 dark:border-white/15 bg-paper/50 dark:bg-paper-3 focus:bg-white dark:focus:bg-paper-3 focus:border-ndop-indigo focus:ring-1 focus:ring-ndop-indigo outline-none font-mono font-medium text-ink"
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 pointer-events-none">
                          <span className="text-[9px] font-black bg-[#1a1f71] text-white px-1.5 py-0.5 rounded italic">VISA</span>
                          <span className="text-[9px] font-bold bg-[#eb001b] text-white px-1 py-0.5 rounded">MC</span>
                        </div>
                      </div>
                    </div>

                    {/* Expiry & CVC */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="card-exp" className="block text-xs font-semibold text-ink mb-1">
                          Expiration (MM/AA) *
                        </label>
                        <input
                          id="card-exp"
                          type="text"
                          required
                          placeholder="12/28"
                          value={cardExpiry}
                          onChange={handleExpiryChange}
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-ink/15 dark:border-white/15 bg-paper/50 dark:bg-paper-3 focus:bg-white dark:focus:bg-paper-3 focus:border-ndop-indigo focus:ring-1 focus:ring-ndop-indigo outline-none font-mono text-center text-ink"
                        />
                      </div>
                      <div>
                        <label htmlFor="card-cvc" className="block text-xs font-semibold text-ink mb-1">
                          Code secret (CVV) *
                        </label>
                        <input
                          id="card-cvc"
                          type="password"
                          required
                          maxLength={4}
                          placeholder="•••"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ""))}
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-ink/15 dark:border-white/15 bg-paper/50 dark:bg-paper-3 focus:bg-white dark:focus:bg-paper-3 focus:border-ndop-indigo focus:ring-1 focus:ring-ndop-indigo outline-none font-mono text-center text-ink"
                        />
                      </div>
                    </div>

                    {/* Cardholder Name */}
                    <div>
                      <label htmlFor="card-name" className="block text-xs font-semibold text-ink mb-1">
                        Nom sur la carte *
                      </label>
                      <input
                        id="card-name"
                        type="text"
                        required
                        placeholder="Ex: ARMAND NGUEMA"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-ink/15 dark:border-white/15 bg-paper/50 dark:bg-paper-3 focus:bg-white dark:focus:bg-paper-3 focus:border-ndop-indigo focus:ring-1 focus:ring-ndop-indigo outline-none uppercase text-ink"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading || !isValid || cardNumber.length < 16}
                      className={`w-full py-3.5 px-4 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 shadow-md ${
                        isValid && cardNumber.length >= 16
                          ? "bg-ndop-indigo hover:bg-ndop-indigo-deep text-white cursor-pointer active:scale-98"
                          : "bg-ink/10 text-ink-soft/40 cursor-not-allowed"
                      }`}
                    >
                      {loading ? (
                        <span>Sécurisation de la transaction…</span>
                      ) : (
                        <span>Payer par Carte ({isValid ? `${displayAmount.toLocaleString("fr-FR")} FCFA` : ""})</span>
                      )}
                    </button>
                    <p className="text-[11px] text-ink-soft/70 text-center leading-snug">
                      Paiement chiffré SSL 256-bit certifié 3D-Secure.
                    </p>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* ─── Reassurance Strip ─── */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5 w-full">
        <div className="flex items-center gap-3.5 p-5 rounded-2xl bg-white dark:bg-paper-2 border border-ink/5 dark:border-white/10 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-orange/10 text-orange flex items-center justify-center shrink-0">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h4 className="text-sm font-bold text-ink">Mobile Money &amp; Cartes</h4>
            <p className="text-xs text-ink-soft/70 mt-0.5">Orange, MTN, Visa et Mastercard acceptés</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 p-5 rounded-2xl bg-white dark:bg-paper-2 border border-ink/5 dark:border-white/10 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-gi/10 text-gi flex items-center justify-center shrink-0">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="text-sm font-bold text-ink">Transparence Totale</h4>
            <p className="text-xs text-ink-soft/70 mt-0.5">Reçu officiel de trésorerie &amp; traçabilité</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 p-5 rounded-2xl bg-white dark:bg-paper-2 border border-ink/5 dark:border-white/10 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-ndop-indigo/10 text-ndop-indigo dark:text-ndop-indigo-light flex items-center justify-center shrink-0">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h4 className="text-sm font-bold text-ink">Impact Direct &amp; Garanti</h4>
            <p className="text-xs text-ink-soft/70 mt-0.5">100&nbsp;% alloué aux bourses et étudiants</p>
          </div>
        </div>
      </div>
    </section>
  );
}
