"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { readToken, clearToken } from "@/lib/storage";
import {
  getMemberDashboard,
  getMemberContributions,
  payMonthlyContribution,
  updateMemberProfile,
  logout,
  type MemberDashboardData,
  type MemberContributionRecord,
  type ContributionReceipt,
} from "@/lib/api";
import { BrandLogo } from "@/components/ui/BrandLogo";

type ActiveTab = "cotisations" | "historique" | "carte" | "profil";

function formatFcfa(value: unknown): string {
  const amount = typeof value === "number"
    ? value
    : typeof value === "string" && value.trim()
      ? Number(value)
      : Number.NaN;

  return Number.isFinite(amount)
    ? amount.toLocaleString("fr-FR")
    : "Indisponible";
}

/** SVG QR Code élégant et autonome */
function SvgQrCode({ code, className }: { code: string; className?: string }) {
  return (
    <div className={`relative flex flex-col items-center justify-center p-2 bg-white rounded-xl shadow-xs border border-ink/10 ${className}`}>
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-ink"
        fill="currentColor"
        aria-hidden
      >
        {/* Motif QR Code stylisé haute précision */}
        <rect x="0" y="0" width="100" height="100" fill="white" />
        {/* Coin supérieur gauche */}
        <rect x="10" y="10" width="24" height="24" fill="#0b4a28" />
        <rect x="14" y="14" width="16" height="16" fill="white" />
        <rect x="18" y="18" width="8" height="8" fill="#0b4a28" />
        {/* Coin supérieur droit */}
        <rect x="66" y="10" width="24" height="24" fill="#0b4a28" />
        <rect x="70" y="14" width="16" height="16" fill="white" />
        <rect x="74" y="18" width="8" height="8" fill="#0b4a28" />
        {/* Coin inférieur gauche */}
        <rect x="10" y="66" width="24" height="24" fill="#0b4a28" />
        <rect x="14" y="70" width="16" height="16" fill="white" />
        <rect x="18" y="74" width="8" height="8" fill="#0b4a28" />
        {/* Données matricielles */}
        <rect x="42" y="10" width="6" height="6" fill="#0b4a28" />
        <rect x="52" y="16" width="6" height="6" fill="#0b4a28" />
        <rect x="42" y="24" width="6" height="6" fill="#0b4a28" />
        <rect x="16" y="42" width="6" height="6" fill="#0b4a28" />
        <rect x="24" y="48" width="6" height="6" fill="#0b4a28" />
        <rect x="36" y="42" width="6" height="6" fill="#0b4a28" />
        <rect x="46" y="42" width="8" height="8" fill="#0b4a28" />
        <rect x="58" y="38" width="6" height="6" fill="#0b4a28" />
        <rect x="70" y="42" width="6" height="6" fill="#0b4a28" />
        <rect x="80" y="48" width="8" height="6" fill="#0b4a28" />
        <rect x="42" y="58" width="6" height="8" fill="#0b4a28" />
        <rect x="54" y="54" width="8" height="6" fill="#0b4a28" />
        <rect x="66" y="62" width="6" height="6" fill="#0b4a28" />
        <rect x="76" y="70" width="6" height="6" fill="#0b4a28" />
        <rect x="42" y="74" width="8" height="6" fill="#0b4a28" />
        <rect x="54" y="80" width="6" height="6" fill="#0b4a28" />
        <rect x="66" y="78" width="8" height="6" fill="#0b4a28" />
        <rect x="82" y="82" width="6" height="6" fill="#0b4a28" />
      </svg>
      <span className="text-[8px] font-mono font-bold text-gi-deep tracking-tighter mt-1 truncate max-w-full">
        {code.slice(-10)}
      </span>
    </div>
  );
}

export default function MemberDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<MemberDashboardData | null>(null);
  const [history, setHistory] = useState<MemberContributionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>("cotisations");

  // Modal de paiement
  const [showPayModal, setShowPayModal] = useState(false);
  const [payMonth, setPayMonth] = useState<number>(new Date().getMonth() + 1);
  const [payAmount, setPayAmount] = useState<number>(2000);
  const [payMethod, setPayMethod] = useState<"mobile_money" | "card">("mobile_money");
  const [operator, setOperator] = useState<"MTN" | "ORANGE">("MTN");
  const [phone, setPhone] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [payLoading, setPayLoading] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ContributionReceipt | null>(null);

  // Édition profil
  const [editPhone, setEditPhone] = useState("");
  const [editBio, setEditBio] = useState("");
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);

  const [, startTransition] = useTransition();

  const loadDashboard = async () => {
    const token = readToken();
    if (!token) {
      router.replace("/connexion?next=/espace-membre");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const [resDash, resHist] = await Promise.all([
        getMemberDashboard(),
        getMemberContributions().catch(() => []),
      ]);
      setData(resDash);
      setHistory(Array.isArray(resHist) ? resHist : []);
      setEditPhone(resDash.member.phone || "");
      setEditBio(resDash.member.bio || "");
      if (resDash.member.phone) {
        setPhone(resDash.member.phone);
      }
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les données du membre. Veuillez vous reconnecter.");
      clearToken();
      router.replace("/connexion?next=/espace-membre");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      /* ignore */
    }
    clearToken();
    startTransition(() => {
      router.replace("/connexion");
    });
  };

  const handleOpenPay = (month?: number) => {
    setPayError(null);
    setReceipt(null);
    if (month) {
      setPayMonth(month);
    } else {
      const firstUnpaid = data?.months.find((m) => m.state === "late" || m.state === "current");
      setPayMonth(firstUnpaid ? firstUnpaid.month : new Date().getMonth() + 1);
    }
    setShowPayModal(true);
  };

  const handleCardNumberChange = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    const formatted = digits.replace(/(.{4})/g, "$1 ").trim();
    setCardNumber(formatted);
  };

  const handleExpiryChange = (value: string) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 4);
    if (cleaned.length >= 3) {
      setCardExpiry(`${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`);
    } else {
      setCardExpiry(cleaned);
    }
  };

  const handleProcessPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setPayError(null);
    setPayLoading(true);

    try {
      if (payMethod === "mobile_money") {
        const cleanPhone = phone.replace(/\D/g, "");
        if (cleanPhone.length < 9) {
          throw new Error("Veuillez saisir un numéro de téléphone valide à 9 chiffres (ex: 699112233).");
        }
      } else {
        const cleanCard = cardNumber.replace(/\s+/g, "");
        if (cleanCard.length < 16) {
          throw new Error("Numéro de carte incomplet (16 chiffres requis).");
        }
        if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
          throw new Error("Date d'expiration invalide (MM/AA).");
        }
        if (cardCvc.length < 3) {
          throw new Error("Code CVC invalide (3 chiffres).");
        }
      }

      const res = await payMonthlyContribution({
        month: payMonth,
        year: data?.stats.year || new Date().getFullYear(),
        amountFcfa: payAmount,
        paymentMethod: payMethod,
        paymentOperator: payMethod === "card" ? "Visa/Mastercard" : operator,
        phone: payMethod === "mobile_money" ? phone : undefined,
      });

      if (res.success && res.receipt) {
        setReceipt(res.receipt);
        const [refreshedDash, refreshedHist] = await Promise.all([
          getMemberDashboard(),
          getMemberContributions().catch(() => []),
        ]);
        setData(refreshedDash);
        setHistory(Array.isArray(refreshedHist) ? refreshedHist : []);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Une erreur est survenue lors de la validation du paiement.";
      setPayError(msg);
    } finally {
      setPayLoading(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaving(true);
    setProfileSuccess(null);
    try {
      await updateMemberProfile({
        phone: editPhone,
        bio: editBio,
      });
      setProfileSuccess("Vos coordonnées ont été enregistrées avec succès !");
      const refreshed = await getMemberDashboard();
      setData(refreshed);
    } catch {
      alert("Erreur lors de la mise à jour du profil.");
    } finally {
      setProfileSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center p-4">
        <div className="card-panel rounded-3xl p-10 text-center space-y-6 max-w-sm w-full shadow-2xl border border-ink/10">
          <div className="flex justify-center">
            <div className="h-16 w-16 rounded-2xl bg-gi-deep flex items-center justify-center text-white shadow-md">
              <svg className="h-8 w-8 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" strokeOpacity="0.2" />
                <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <div>
            <p className="font-display text-xl font-black text-gi-deep dark:text-gi">Espace Membre</p>
            <p className="text-xs text-ink-soft mt-1">Connexion sécurisée en cours...</p>
          </div>
          <div className="space-y-2">
            <div className="skeleton h-3 w-full rounded-md" />
            <div className="skeleton h-3 w-4/5 mx-auto rounded-md" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center p-4">
        <div className="card-panel rounded-3xl p-8 max-w-md text-center space-y-5 shadow-2xl border border-rose-200">
          <div className="mx-auto h-14 w-14 flex items-center justify-center rounded-2xl bg-rose-50 text-rose-600 border border-rose-200">
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" strokeLinecap="round" />
              <line x1="12" y1="16" x2="12.01" y2="16" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Session indisponible</h2>
            <p className="text-xs text-ink-soft mt-1.5">{error || "Votre session a expiré. Veuillez vous reconnecter."}</p>
          </div>
          <Link href="/connexion?next=/espace-membre" className="btn-primary block text-sm">
            Se reconnecter
          </Link>
          <Link href="/" className="text-xs text-ink-soft hover:text-gi-deep dark:text-gi underline block">
            Retourner à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  const { member, stats, months, digitalCard, upcomingEvents } = data;
  const progressPercent = Math.min(100, Math.round((stats.paidCount / 12) * 100));

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      {/* ─── BANDEAU INSTITUTIONNEL SUPÉRIEUR ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#072a17] via-[#0b4a28] to-[#052011] text-white shadow-xl">
        {/* Filigrane géométrique Ndop */}
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage: "url(/patterns/ndop-repeat-dark.svg)",
            backgroundSize: "90px 90px",
          }}
          aria-hidden
        />

        <div className="relative mx-auto w-[94%] max-w-7xl py-8 sm:py-12">
          {/* Fil d'Ariane & statut */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/15 mb-6 text-xs text-white/75 font-medium">
            <div className="flex items-center gap-2">
              <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
              <span>/</span>
              <span className="text-white font-semibold">Portail Membre</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white/90 font-mono">Année Académique {stats.year}</span>
            </div>
          </div>

          {/* En-tête du profil avec avatar et actions */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-6">
              {/* Avatar avec initiales */}
              <div className="relative h-18 w-18 sm:h-22 sm:w-22 rounded-2xl bg-white/10 border-2 border-gi flex items-center justify-center text-gi text-3xl sm:text-4xl font-black font-serif shadow-2xl shrink-0 backdrop-blur-md">
                {member.firstName ? member.firstName[0] : member.name[0]}
                {member.lastName ? member.lastName[0] : ""}
                <span className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-emerald-500 border-2 border-[#072a17] shadow" title="Compte Actif" />
              </div>

              {/* Titre et détails cursus */}
              <div className="space-y-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-white tracking-tight">
                    {member.name}
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gi/25 text-white border border-gi/50">
                    {member.role || "Membre Actif"}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-white/85 flex items-center gap-2 flex-wrap">
                  <span className="font-mono bg-white/15 px-2 py-0.5 rounded text-white font-semibold">{member.matricule}</span>
                  <span>•</span>
                  <span>{member.department}</span>
                  <span>•</span>
                  <span>Niveau {member.level}</span>
                </p>
                <p className="text-[11px] text-white/65 pt-0.5">
                  Membre enregistré depuis {member.memberSince} · École Nationale Supérieure Polytechnique de Yaoundé
                </p>
              </div>
            </div>

            {/* Actions rapides header */}
            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto pt-2 lg:pt-0">
              <button
                type="button"
                onClick={() => handleOpenPay()}
                className="btn-primary text-xs sm:text-sm py-2.5 px-5 shadow-lg flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
                <span>Cotiser maintenant</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="px-3.5 py-2.5 rounded-xl border border-white/25 hover:bg-white/10 text-white/90 text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5"
                title="Se déconnecter"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>Déconnexion</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BARRE D'ONGLETS RESPONSIVE ─── */}
      <div className="sticky top-0 z-30 bg-paper-2/95 border-b border-ink/10 dark:border-white/10 backdrop-blur-md shadow-xs">
        <div className="mx-auto w-[94%] max-w-7xl flex gap-1 sm:gap-2 overflow-x-auto scrollbar-none py-1">
          {[
            { id: "cotisations" as const, label: "Calendrier des Cotisations", icon: "💳", badge: `${stats.paidCount}/12` },
            { id: "historique" as const, label: "Historique & Reçus", icon: "📋", badge: history.length > 0 ? String(history.length) : undefined },
            { id: "carte" as const, label: "Carte de Membre Numérique", icon: "🪪" },
            { id: "profil" as const, label: "Profil & Cursus", icon: "🎓" },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 whitespace-nowrap px-4 py-3 text-xs sm:text-sm font-display font-bold border-b-2 transition-all ${
                  isActive
                    ? "border-gi-deep dark:border-gi text-gi-deep dark:text-gi bg-gi/5 dark:bg-gi/10"
                    : "border-transparent text-ink-soft hover:text-ink hover:bg-paper"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      isActive ? "bg-gi-deep text-white dark:bg-gi dark:text-[#07120a]" : "bg-ink/10 text-ink-soft"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── CORPS DU TABLEAU DE BORD ─── */}
      <main className="mx-auto w-[94%] max-w-7xl pt-8 sm:pt-10">

        {/* ── KPIS STATUTAIRES DE SYNTHÈSE ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {/* KPI 1 : Total cotisé */}
          <div className="card-panel p-5 bg-white dark:bg-paper-2 rounded-2xl border border-ink/10 dark:border-white/10 shadow-sm flex flex-col justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
              Total Cotisé · {stats.year}
            </span>
            <div className="my-2 flex items-baseline gap-2">
              <span className="text-3xl font-black font-serif text-gi-deep dark:text-gi">
                {formatFcfa(stats.totalPaidFcfa)}
              </span>
              <span className="text-xs font-bold text-ink-soft">FCFA</span>
            </div>
            <div className="pt-2 border-t border-ink/5 dark:border-white/5 flex items-center justify-between text-xs text-ink-soft">
              <span>Tarif : 2 000 FCFA / mois</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">100% transparent</span>
            </div>
          </div>

          {/* KPI 2 : Mois réglés avec jauge */}
          <div className="card-panel p-5 bg-white dark:bg-paper-2 rounded-2xl border border-ink/10 dark:border-white/10 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                Progression Annuelle
              </span>
              <span className="text-xs font-mono font-bold text-gi-deep dark:text-gi">{progressPercent}%</span>
            </div>
            <div className="my-2 flex items-baseline gap-2">
              <span className="text-3xl font-black font-serif text-gi-deep dark:text-gi">{stats.paidCount}</span>
              <span className="text-xs font-semibold text-ink-soft">/ 12 mois réglés</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-paper-3 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gi-deep dark:bg-gi h-2 rounded-full transition-all duration-700"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* KPI 3 : Statut statutaire */}
          <div className="card-panel p-5 bg-white dark:bg-paper-2 rounded-2xl border border-ink/10 dark:border-white/10 shadow-sm flex flex-col justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
              Statut Statutaire
            </span>
            <div className="my-2">
              {stats.isUpToDate ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse" />
                  À jour du mois en cours
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                  <span className="h-2 w-2 rounded-full bg-amber-600 dark:bg-amber-400" />
                  Cotisation en attente
                </span>
              )}
            </div>
            <p className="text-[11px] text-ink-soft pt-2 border-t border-ink/5 dark:border-white/5">
              {stats.isUpToDate ? "✓ Droit de vote actif aux Assemblées" : "Régularisez pour participer aux votes"}
            </p>
          </div>

          {/* KPI 4 : Carte numérique */}
          <div className="card-panel p-5 bg-white dark:bg-paper-2 rounded-2xl border border-ink/10 dark:border-white/10 shadow-sm flex flex-col justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink-soft">
              Carte de Membre
            </span>
            <div className="my-2 flex items-center justify-between">
              <span className="font-mono text-sm font-bold text-gi-deep dark:text-gi bg-gi/10 px-2.5 py-1 rounded-lg border border-gi/20">
                ACTIVE 2026
              </span>
              <button
                type="button"
                onClick={() => setActiveTab("carte")}
                className="text-xs font-bold text-gi-deep dark:text-gi hover:underline flex items-center gap-1"
              >
                <span>Voir</span>
                <span>→</span>
              </button>
            </div>
            <p className="text-[11px] text-ink-soft pt-2 border-t border-ink/5 dark:border-white/5">
              Certificat officiel avec code QR de vérification
            </p>
          </div>
        </div>

        {/* ─── ONGLET 1 : COTISATIONS MENSUELLES ─── */}
        {activeTab === "cotisations" && (
          <div className="space-y-8">
            <div className="card-panel p-6 sm:p-8 bg-white dark:bg-paper-2 rounded-3xl border border-ink/10 dark:border-white/10 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-ink/10">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold font-serif text-gi-deep dark:text-gi">
                    Calendrier de Cotisation {stats.year}
                  </h2>
                  <p className="text-xs sm:text-sm text-ink-soft mt-1 max-w-2xl">
                    Chaque membre cotise 2 000 FCFA/mois. Les fonds sont affectés aux bourses d'excellence, au tutorat académique et aux projets de développement au Koung-Khi.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenPay()}
                  className="btn-primary text-xs sm:text-sm py-2.5 px-5 shrink-0 self-start sm:self-auto"
                >
                  Régler un mois
                </button>
              </div>

              {/* Grille des 12 mois */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
                {months.map((m) => {
                  const isPaid = m.state === "paid";
                  const isCurrent = m.state === "current";
                  const isLate = m.state === "late";

                  return (
                    <div
                      key={m.month}
                      className={`rounded-2xl border p-4.5 transition-all flex flex-col justify-between ${
                        isPaid
                          ? "bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700/60 shadow-xs"
                          : isCurrent
                          ? "bg-amber-50/70 dark:bg-amber-950/30 border-amber-300 dark:border-amber-700/60 ring-2 ring-amber-400/40 shadow-xs"
                          : isLate
                          ? "bg-rose-50/50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60"
                          : "bg-paper/40 dark:bg-paper-3/60 border-ink/10 dark:border-white/10 opacity-85"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif font-bold text-base text-ink">{m.name}</span>
                        {isPaid && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700">
                            Réglé ✓
                          </span>
                        )}
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-200 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700">
                            En cours
                          </span>
                        )}
                        {isLate && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200 border border-rose-300 dark:border-rose-700">
                            En attente
                          </span>
                        )}
                        {m.state === "upcoming" && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold text-ink-soft bg-paper dark:bg-paper-2 border border-ink/10 dark:border-white/10">
                            À venir
                          </span>
                        )}
                      </div>

                      <div className="my-3">
                        <p className="text-lg font-black font-serif text-gi-deep dark:text-gi">
                          {formatFcfa(m.amountFcfa)} FCFA
                        </p>
                        {isPaid && m.reference && (
                          <p className="text-[10px] font-mono text-ink-soft mt-0.5 truncate">
                            Réf : {m.reference}
                          </p>
                        )}
                      </div>

                      <div className="pt-2 border-t border-ink/8 dark:border-white/10">
                        {isPaid ? (
                          <div className="flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                            <span>Validé</span>
                            <span className="text-[10px] font-mono">{m.paidAt || "2026"}</span>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleOpenPay(m.month)}
                            className="w-full py-2 px-3 rounded-xl bg-gi-deep hover:bg-gi text-white hover:text-[#07120a] text-xs font-bold font-serif transition-colors shadow-xs"
                          >
                            Payer ce mois
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Encadré d'impact des cotisations */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="card-panel p-6 bg-white dark:bg-paper-2 rounded-3xl border border-ink/10 dark:border-white/10 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-gi-deep dark:text-gi font-bold font-serif text-base">
                  <span className="text-xl">🎯</span>
                  <h3>À quoi servent vos cotisations ?</h3>
                </div>
                <ul className="text-xs sm:text-sm text-ink-soft space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-gi-deep dark:text-gi font-bold">1.</span>
                    <span>Financement des bourses académiques pour les élèves méritants de l'ENSPY.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gi-deep dark:text-gi font-bold">2.</span>
                    <span>Organisation des sessions de mentorat technique et d'insertion professionnelle.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gi-deep dark:text-gi font-bold">3.</span>
                    <span>Logistique des assemblées générales et des rencontres de réseautage.</span>
                  </li>
                </ul>
              </div>

              {/* Prochains Événements */}
              <div className="card-panel p-6 bg-white dark:bg-paper-2 rounded-3xl border border-ink/10 dark:border-white/10 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gi-deep dark:text-gi font-bold font-serif text-base">
                    <span className="text-xl">📅</span>
                    <h3>Vie de l'Association</h3>
                  </div>
                  <Link href="/events" className="text-xs font-bold text-gi-deep dark:text-gi hover:underline">
                    Tout l'agenda →
                  </Link>
                </div>
                {upcomingEvents && upcomingEvents.length > 0 ? (
                  <div className="space-y-2.5">
                    {upcomingEvents.map((evt) => (
                      <div key={evt.id} className="p-3 rounded-xl bg-paper border border-ink/8 flex items-center justify-between gap-3 text-xs">
                        <div className="min-w-0">
                          <p className="font-bold text-ink truncate">{evt.title}</p>
                          <p className="text-[11px] text-ink-soft truncate">{evt.description}</p>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] bg-gi/15 text-gi-deep dark:text-gi px-2 py-0.5 rounded font-bold">
                          {evt.event_date}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-ink-soft">Aucun événement immédiat programmé.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ─── ONGLET 2 : HISTORIQUE DES COTISATIONS & REÇUS ─── */}
        {activeTab === "historique" && (
          <div className="card-panel p-6 sm:p-8 bg-white dark:bg-paper-2 rounded-3xl border border-ink/10 dark:border-white/10 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-ink/10">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-gi-deep dark:text-gi">
                  Historique Complet des Contributions
                </h2>
                <p className="text-xs sm:text-sm text-ink-soft mt-1">
                  Relevé certifié de toutes vos transactions et justificatifs de paiement pour l'exercice en cours.
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-secondary text-xs py-2 px-4 flex items-center gap-1.5 self-start sm:self-auto"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                <span>Imprimer le relevé</span>
              </button>
            </div>

            {history.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <p className="text-sm font-semibold text-ink">Aucun reçu disponible pour le moment.</p>
                <p className="text-xs text-ink-soft max-w-sm mx-auto">
                  Dès que vous effectuez votre première cotisation mensuelle, le reçu officiel et la référence de paiement apparaîtront ici.
                </p>
                <button
                  type="button"
                  onClick={() => handleOpenPay()}
                  className="btn-primary text-xs py-2 px-4"
                >
                  Régler ma première cotisation
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-ink/10 text-[11px] font-bold uppercase tracking-wider text-ink-soft">
                      <th className="py-3 px-3">Référence</th>
                      <th className="py-3 px-3">Mois / Période</th>
                      <th className="py-3 px-3">Montant</th>
                      <th className="py-3 px-3">Mode</th>
                      <th className="py-3 px-3">Date</th>
                      <th className="py-3 px-3">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/8">
                    {history.map((row) => (
                      <tr key={row.id} className="hover:bg-paper/60 transition-colors">
                        <td className="py-3 px-3 font-mono font-bold text-gi-deep dark:text-gi">
                          {row.transactionReference}
                        </td>
                        <td className="py-3 px-3 font-semibold text-ink">
                          Mois {row.month} / {row.year}
                        </td>
                        <td className="py-3 px-3 font-mono font-bold">
                          {formatFcfa(row.amountFcfa)} FCFA
                        </td>
                        <td className="py-3 px-3 text-ink-soft">
                          {row.paymentOperator || row.paymentMethod}
                        </td>
                        <td className="py-3 px-3 text-ink-soft font-mono text-xs">
                          {row.paidAt || "Validé"}
                        </td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700">
                            Validé ✓
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ─── ONGLET 3 : CARTE DE MEMBRE NUMÉRIQUE ─── */}
        {activeTab === "carte" && (
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="card-panel p-6 sm:p-8 bg-white dark:bg-paper-2 rounded-3xl border border-ink/10 dark:border-white/10 shadow-sm text-center">
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-gi-deep dark:text-gi mb-2">
                Carte de Membre Numérique Officielle
              </h2>
              <p className="text-xs sm:text-sm text-ink-soft mb-8 max-w-lg mx-auto">
                Attestation officielle d'appartenance à l'Association des Étudiants Polytechniciens du Koung-Khi (E-PORIKK) — ENSPY Yaoundé.
              </p>

              {/* Simulation Badge Carte Format ISO ID-1 */}
              <div className="relative mx-auto w-full max-w-md rounded-3xl bg-gradient-to-br from-[#062414] via-[#0b4a28] to-[#041a0e] text-white p-6 sm:p-7 shadow-2xl border-2 border-gi/50 overflow-hidden text-left">
                {/* Filigrane armoirie / logo */}
                <div className="absolute -right-12 -bottom-12 opacity-12 pointer-events-none w-56 h-56">
                  <BrandLogo variant="header" className="w-full h-full" />
                </div>

                {/* En-tête de la carte */}
                <div className="flex items-center justify-between border-b border-white/20 pb-4">
                  <div className="flex items-center gap-3">
                    <BrandLogo variant="header" className="h-10 w-auto" />
                    <div>
                      <span className="text-xs font-mono font-bold tracking-widest text-gi uppercase block">
                        E-PORIKK CAMEROUN
                      </span>
                      <span className="text-[10px] text-white/75 tracking-wider uppercase block">
                        Polytechniciens du Koung-Khi
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-gi/25 border border-gi/50 rounded-lg text-[10px] font-mono font-bold text-white">
                    {digitalCard.validUntil}
                  </span>
                </div>

                {/* Données du titulaire */}
                <div className="my-6 flex gap-4 items-center">
                  <div className="h-20 w-20 rounded-2xl bg-white/10 border-2 border-gi flex items-center justify-center text-gi text-3xl font-black font-serif shadow-inner shrink-0">
                    {member.name[0]}
                  </div>
                  <div className="space-y-1 min-w-0">
                    <p className="text-[10px] uppercase text-white/60 font-mono tracking-wider">Titulaire certifié</p>
                    <p className="font-serif font-black text-xl text-white tracking-tight truncate">{member.name}</p>
                    <p className="text-xs text-gi font-semibold truncate">{member.department} · Niveau {member.level}</p>
                    <p className="text-xs font-mono text-white/85">
                      Matricule : <span className="text-white font-bold">{member.matricule}</span>
                    </p>
                  </div>
                </div>

                {/* Pied de carte avec statut & QR code */}
                <div className="flex items-end justify-between border-t border-white/20 pt-4">
                  <div>
                    <span className="text-[10px] uppercase text-white/60 block font-mono">Statut officiel</span>
                    <span className="inline-block mt-0.5 text-xs font-bold text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-500/40">
                      {digitalCard.status}
                    </span>
                  </div>
                  <SvgQrCode code={digitalCard.qrValidationCode} className="w-16 h-16 shrink-0" />
                </div>
              </div>

              {/* Bouton Impression */}
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-primary text-xs sm:text-sm py-2.5 px-6 shadow-md flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  <span>Imprimer ma carte de membre</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ─── ONGLET 4 : PROFIL & CURSUS POLYTECHNIQUE ─── */}
        {activeTab === "profil" && (
          <div className="max-w-2xl mx-auto">
            <div className="card-panel p-6 sm:p-8 bg-white dark:bg-paper-2 rounded-3xl border border-ink/10 dark:border-white/10 shadow-sm space-y-6">
              <div className="pb-4 border-b border-ink/10">
                <h2 className="text-xl sm:text-2xl font-bold font-serif text-gi-deep dark:text-gi">
                  Informations Académiques & Coordonnées
                </h2>
                <p className="text-xs sm:text-sm text-ink-soft mt-1">
                  Les données académiques (matricule, filière) sont certifiées par le bureau de l'association.
                </p>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink-soft mb-1">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      disabled
                      value={member.name}
                      className="w-full rounded-xl border border-ink/10 bg-slate-50 dark:bg-paper-3 dark:border-white/10 px-3.5 py-2.5 text-sm text-ink-soft font-medium cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink-soft mb-1">
                      Courriel Universitaire
                    </label>
                    <input
                      type="email"
                      disabled
                      value={member.email}
                      className="w-full rounded-xl border border-ink/10 bg-slate-50 dark:bg-paper-3 dark:border-white/10 px-3.5 py-2.5 text-sm text-ink-soft font-medium cursor-not-allowed"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink-soft mb-1">
                      Matricule ENSPY
                    </label>
                    <input
                      type="text"
                      disabled
                      value={member.matricule}
                      className="w-full rounded-xl border border-ink/10 bg-slate-50 dark:bg-paper-3 dark:border-white/10 px-3.5 py-2.5 text-sm font-mono text-ink-soft cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-ink-soft mb-1">
                      Filière / Département
                    </label>
                    <input
                      type="text"
                      disabled
                      value={member.department}
                      className="w-full rounded-xl border border-ink/10 bg-slate-50 dark:bg-paper-3 dark:border-white/10 px-3.5 py-2.5 text-sm text-ink-soft cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="edit-phone" className="block text-xs font-bold uppercase tracking-wider text-gi-deep dark:text-gi mb-1">
                    Numéro de Téléphone (Mobile Money & Contact)
                  </label>
                  <input
                    id="edit-phone"
                    type="tel"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    placeholder="6XXXXXXXX"
                    className="w-full rounded-xl border border-ink/20 px-3.5 py-2.5 text-sm text-ink focus:border-gi-deep focus:ring-2 focus:ring-gi/20 outline-none transition-all font-mono"
                  />
                  <p className="text-[11px] text-ink-soft mt-1">Numéro utilisé pour la validation de vos cotisations Mobile Money.</p>
                </div>

                <div>
                  <label htmlFor="edit-bio" className="block text-xs font-bold uppercase tracking-wider text-gi-deep dark:text-gi mb-1">
                    Présentation & Centres d'Intérêt en Ingénierie
                  </label>
                  <textarea
                    id="edit-bio"
                    rows={4}
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    placeholder="Ex: Passionné d'intelligence artificielle, réseaux et développement territorial au Koung-Khi..."
                    className="w-full rounded-xl border border-ink/20 px-3.5 py-2.5 text-sm text-ink focus:border-gi-deep focus:ring-2 focus:ring-gi/20 outline-none transition-all"
                  />
                </div>

                {profileSuccess && (
                  <p className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 text-xs font-semibold">
                    {profileSuccess}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={profileSaving}
                  className="btn-primary text-xs sm:text-sm py-2.5 px-6 shadow-md"
                >
                  {profileSaving ? "Enregistrement en cours..." : "Enregistrer mes modifications"}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* ─── MODAL DE COTISATION MENSUELLE SÉCURISÉE ─── */}
      {showPayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-paper-2 rounded-3xl border border-ink/10 dark:border-white/10 shadow-2xl max-w-lg w-full p-6 sm:p-8 max-h-[92vh] overflow-y-auto">
            {/* Cas Reçu Validé */}
            {receipt ? (
              <div className="text-center space-y-4">
                <div className="h-16 w-16 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 rounded-2xl flex items-center justify-center mx-auto text-3xl font-bold shadow-xs">
                  ✓
                </div>
                <h3 className="text-2xl font-serif font-black text-gi-deep dark:text-gi">Cotisation Validée avec Succès</h3>
                <p className="text-xs sm:text-sm text-ink-soft">
                  Votre contribution pour le mois de <strong className="text-gi-deep dark:text-gi">{receipt.monthName} {receipt.year}</strong> a été enregistrée dans le grand livre de l'association.
                </p>

                {/* Reçu certifié */}
                <div className="bg-[#FAF8F5] dark:bg-paper-3 border border-ink/10 dark:border-white/10 rounded-2xl p-4.5 text-left font-mono text-xs space-y-2">
                  <div className="flex justify-between border-b border-ink/10 pb-1.5">
                    <span className="text-ink-soft">RÉFÉRENCE :</span>
                    <span className="font-bold text-gi-deep dark:text-gi">{receipt.reference}</span>
                  </div>
                  <div className="flex justify-between border-b border-ink/10 pb-1.5">
                    <span className="text-ink-soft">MONTANT RÉGLÉ :</span>
                    <span className="font-bold">{formatFcfa(receipt.amountFcfa)} FCFA</span>
                  </div>
                  <div className="flex justify-between border-b border-ink/10 pb-1.5">
                    <span className="text-ink-soft">DATE DE VALIDATION :</span>
                    <span>{receipt.paidAt}</span>
                  </div>
                  <div className="flex justify-between border-b border-ink/10 pb-1.5">
                    <span className="text-ink-soft">MODE OPÉRATOIRE :</span>
                    <span>{receipt.paymentMethod} ({receipt.operator})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-soft">TITULAIRE :</span>
                    <span>{receipt.memberName}</span>
                  </div>
                </div>

                <div className="pt-3 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="btn-secondary text-xs py-3 w-full"
                  >
                    Imprimer ce reçu
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPayModal(false)}
                    className="btn-primary text-xs py-3 w-full"
                  >
                    Retour au tableau de bord
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleProcessPayment} className="space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-ink/10">
                  <h3 className="text-xl font-serif font-black text-gi-deep dark:text-gi">
                    Régler ma cotisation
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowPayModal(false)}
                    className="text-ink-soft hover:text-ink text-xl font-bold p-1 rounded-lg"
                    aria-label="Fermer"
                  >
                    ✕
                  </button>
                </div>

                {/* Choix du mois */}
                <div>
                  <label htmlFor="pay-month-select" className="block text-xs font-bold uppercase tracking-wider text-gi-deep dark:text-gi mb-1">
                    Mois concerné
                  </label>
                  <select
                    id="pay-month-select"
                    value={payMonth}
                    onChange={(e) => setPayMonth(Number(e.target.value))}
                    className="w-full rounded-xl border border-ink/20 px-3.5 py-2.5 text-sm text-ink font-semibold focus:border-gi-deep outline-none bg-paper/50"
                  >
                    {months.map((m) => (
                      <option key={m.month} value={m.month} disabled={m.state === "paid"}>
                        {m.name} {stats.year} {m.state === "paid" ? "— Déjà réglé ✓" : ""}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Montant de la cotisation */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-gi-deep dark:text-gi mb-1.5">
                    Montant de la contribution (FCFA)
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[2000, 5000, 10000].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setPayAmount(amt)}
                        className={`py-2 text-xs font-bold font-serif rounded-xl border transition-all ${
                          payAmount === amt
                            ? "bg-gi-deep text-white border-gi-deep shadow-sm"
                            : "bg-paper/40 border-ink/10 text-ink hover:bg-paper"
                        }`}
                      >
                        {formatFcfa(amt)} FCFA
                      </button>
                    ))}
                  </div>
                  <p className="text-[11px] text-ink-soft mt-1">Tarif statutaire standard : 2 000 FCFA</p>
                </div>

                {/* Choix du mode de paiement */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-gi-deep dark:text-gi mb-2">
                    Mode de Règlement
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPayMethod("mobile_money")}
                      className={`p-3.5 rounded-2xl border flex flex-col items-center justify-center gap-1 transition-all ${
                        payMethod === "mobile_money"
                          ? "border-gi-deep dark:border-gi bg-emerald-50 dark:bg-emerald-950/40 text-gi-deep dark:text-gi font-bold ring-2 ring-gi-deep/20 dark:ring-gi/20"
                          : "border-ink/15 text-ink-soft hover:bg-paper/50"
                      }`}
                    >
                      <span className="text-xl">📱</span>
                      <span className="text-xs">Mobile Money</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPayMethod("card")}
                      className={`p-3.5 rounded-2xl border flex flex-col items-center justify-center gap-1 transition-all ${
                        payMethod === "card"
                          ? "border-gi-deep dark:border-gi bg-emerald-50 dark:bg-emerald-950/40 text-gi-deep dark:text-gi font-bold ring-2 ring-gi-deep/20 dark:ring-gi/20"
                          : "border-ink/15 text-ink-soft hover:bg-paper/50"
                      }`}
                    >
                      <span className="text-xl">💳</span>
                      <span className="text-xs">Carte Bancaire</span>
                    </button>
                  </div>
                </div>

                {/* Formulaire Mobile Money */}
                {payMethod === "mobile_money" && (
                  <div className="space-y-3 bg-[#FAF8F5] dark:bg-paper-3 p-4.5 rounded-2xl border border-ink/10 dark:border-white/10">
                    <div className="flex gap-2.5">
                      <button
                        type="button"
                        onClick={() => setOperator("MTN")}
                        className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                          operator === "MTN"
                            ? "bg-yellow-400 text-black border-yellow-500 shadow-sm"
                            : "bg-white dark:bg-paper-2 text-ink-soft border-ink/10 dark:border-white/10"
                        }`}
                      >
                        MTN MoMo (*126#)
                      </button>
                      <button
                        type="button"
                        onClick={() => setOperator("ORANGE")}
                        className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                          operator === "ORANGE"
                            ? "bg-orange-500 text-white border-orange-600 shadow-sm"
                            : "bg-white dark:bg-paper-2 text-ink-soft border-ink/10 dark:border-white/10"
                        }`}
                      >
                        Orange Money (*150#)
                      </button>
                    </div>

                    <div>
                      <label htmlFor="momo-phone-input" className="block text-xs font-medium text-ink-soft mb-1">
                        Numéro de téléphone payeur
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-2.5 text-sm font-semibold text-ink-soft font-mono">
                          +237
                        </span>
                        <input
                          id="momo-phone-input"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="6XXXXXXXX"
                          className="w-full rounded-xl border border-ink/20 dark:border-white/15 pl-16 pr-3.5 py-2.5 text-sm text-ink focus:border-gi-deep outline-none bg-white dark:bg-paper-3 font-mono"
                        />
                      </div>
                      <p className="text-[11px] text-ink-soft mt-1">Vous recevrez une notification de validation USSD sur votre mobile.</p>
                    </div>
                  </div>
                )}

                {/* Formulaire Carte Bancaire */}
                {payMethod === "card" && (
                  <div className="space-y-3 bg-[#FAF8F5] dark:bg-paper-3 p-4.5 rounded-2xl border border-ink/10 dark:border-white/10">
                    <div>
                      <label htmlFor="card-number-input" className="block text-xs font-medium text-ink-soft mb-1">
                        Numéro de Carte
                      </label>
                      <input
                        id="card-number-input"
                        type="text"
                        required
                        value={cardNumber}
                        onChange={(e) => handleCardNumberChange(e.target.value)}
                        placeholder="4111 2222 3333 4444"
                        maxLength={19}
                        className="w-full rounded-xl border border-ink/20 dark:border-white/15 px-3.5 py-2.5 text-sm font-mono text-ink focus:border-gi-deep outline-none bg-white dark:bg-paper-2"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="card-expiry-input" className="block text-xs font-medium text-ink-soft mb-1">
                          Expiration (MM/AA)
                        </label>
                        <input
                          id="card-expiry-input"
                          type="text"
                          required
                          value={cardExpiry}
                          onChange={(e) => handleExpiryChange(e.target.value)}
                          placeholder="12/28"
                          maxLength={5}
                          className="w-full rounded-xl border border-ink/20 dark:border-white/15 px-3.5 py-2.5 text-sm font-mono text-ink focus:border-gi-deep outline-none bg-white dark:bg-paper-2"
                        />
                      </div>
                      <div>
                        <label htmlFor="card-cvc-input" className="block text-xs font-medium text-ink-soft mb-1">
                          CVC
                        </label>
                        <input
                          id="card-cvc-input"
                          type="password"
                          required
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 3))}
                          placeholder="123"
                          maxLength={3}
                          className="w-full rounded-xl border border-ink/20 dark:border-white/15 px-3.5 py-2.5 text-sm font-mono text-ink focus:border-gi-deep outline-none bg-white dark:bg-paper-2"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="card-holder-input" className="block text-xs font-medium text-ink-soft mb-1">
                        Nom du porteur
                      </label>
                      <input
                        id="card-holder-input"
                        type="text"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        placeholder="ARMAND NGUEMA"
                        className="w-full rounded-xl border border-ink/20 dark:border-white/15 px-3.5 py-2.5 text-sm text-ink focus:border-gi-deep outline-none bg-white dark:bg-paper-2 uppercase"
                      />
                    </div>
                  </div>
                )}

                {payError && (
                  <p className="p-3 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 text-xs">
                    {payError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={payLoading}
                  className="w-full btn-primary text-xs sm:text-sm py-3.5 flex items-center justify-center gap-2 shadow-lg"
                >
                  {payLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-ink border-t-transparent" />
                      Validation sécurisée...
                    </>
                  ) : (
                    `Confirmer le paiement de ${formatFcfa(payAmount)} FCFA`
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
