"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NdopFabricDivider } from "@/components/ui/NdopFabricDecor";
import { IconMail, IconPin, IconGlobe } from "@/components/ui/ContactIcons";

const faqList = [
  {
    q: "Qui peut devenir membre de l'E-PORIKK ?",
    a: "Tout étudiant ou diplômé de l'École Nationale Supérieure Polytechnique de Yaoundé (ENSPY) originaire du département du Koung-Khi, ainsi que toute personne sympathisante souhaitant s'investir dans nos projets de développement local et d'entraide.",
  },
  {
    q: "Comment puis-je proposer des offres de stages ou d'emplois aux membres ?",
    a: "Vous pouvez nous envoyer directement votre descriptif de poste via le formulaire ci-dessous (onglet « Partenariat & Stages ») ou contacter directement notre cellule Relations Extérieures.",
  },
  {
    q: "Comment sont attribuées les bourses de la Fondation E-PORIKK ?",
    a: "Les bourses sont attribuées sur critères conjoints d'excellence académique (résultats aux partiels de l'ENSPY) et de situation sociale, sous la supervision du comité d'éthique et de transparence du bureau.",
  },
  {
    q: "Les dons ouvrent-ils droit à un compte-rendu d'utilisation ?",
    a: "Absolument. Un rapport financier et d'impact est envoyé chaque semestre à tous les mécènes et donateurs, précisant chaque franc investi (bourses, équipements pédagogiques, logistique culturelle).",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "general",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full">
      {/* ─── Hero Section ─── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-paper-2 via-paper to-paper py-14 sm:py-20 border-b border-ink/8">
        <div className="mx-auto w-[95%] text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-5 rounded-full text-xs font-semibold bg-gi/10 text-gi-deep dark:text-gi border border-gi/20">
            Écoute · Partenariats · Permanences
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-ink font-serif tracking-tight max-w-3xl mx-auto leading-tight">
            Contactez le Bureau et les Cellules E-PORIKK
          </h1>

          <p className="mt-5 text-base sm:text-lg text-ink-soft max-w-2xl mx-auto leading-relaxed">
            Une question sur nos activités, un projet de partenariat ou envie de rejoindre notre dynamique ? Notre équipe vous répond sous 24 à 48 heures.
          </p>
        </div>
      </section>

      <NdopFabricDivider />

      {/* ─── Contact Info + Form Grid ─── */}
      <section className="w-[95%] mx-auto py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Column: Direct info & Campus */}
          <div className="lg:col-span-5 space-y-6">
            <div className="card-panel p-6 sm:p-8 space-y-6 bg-paper-2 border border-ink/10">
              <h2 className="text-xl font-bold text-ink font-serif border-b border-ink/10 pb-3">
                Coordonnées Officielles
              </h2>

              <ul className="space-y-5 text-sm text-ink-soft">
                <li className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-gi/10 text-gi-deep dark:text-gi flex items-center justify-center shrink-0 mt-0.5">
                    <IconPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-ink font-semibold">Campus Universitaire</strong>
                    <span>École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)</span>
                    <span className="block text-xs text-ink-soft/80 mt-0.5">B.P. 8390 Yaoundé, Cameroun</span>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-gi/10 text-gi-deep dark:text-gi flex items-center justify-center shrink-0 mt-0.5">
                    <IconMail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-ink font-semibold">Courrier Électronique</strong>
                    <a href="mailto:contact@eporikk.org" className="link-accent">
                      contact@eporikk.org
                    </a>
                    <span className="block text-xs text-ink-soft/80 mt-0.5">Réponse garantie sous 48h</span>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-gi/10 text-gi-deep dark:text-gi flex items-center justify-center shrink-0 mt-0.5">
                    <IconGlobe className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-ink font-semibold">Permanence et Écoute</strong>
                    <span>Cellule d'accueil et d'orientation des étudiants</span>
                    <span className="block text-xs text-ink-soft/80 mt-0.5">Campus ENSPY · Mercredi 13h-17h</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7">
            <div className="card-panel p-6 sm:p-10 bg-white dark:bg-paper-2 border border-ink/10 dark:border-white/10 shadow-lg rounded-2xl">
              <h2 className="text-2xl font-bold text-ink font-serif mb-2">
                Envoyez-nous un Message
              </h2>
              <p className="text-sm text-ink-soft mb-6">
                Remplissez ce formulaire et notre secrétariat général orientera votre demande vers la cellule compétente.
              </p>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-gi/10 border border-gi/20 text-center space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-full bg-gi text-white flex items-center justify-center font-bold text-xl">
                    ✓
                  </div>
                  <h3 className="text-lg font-bold text-gi-deep dark:text-gi">Message bien envoyé !</h3>
                  <p className="text-sm text-ink-soft">
                    Merci pour votre intérêt envers l'E-PORIKK. Un membre du bureau prendra contact avec vous dans les plus brefs délais.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-semibold text-gi-deep dark:text-gi hover:underline"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-ink mb-1.5">
                        Nom complet *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Ex: Armand Nguema"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="form-input"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-ink mb-1.5">
                        Adresse e-mail *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="votre.email@domaine.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-semibold text-ink mb-1.5">
                        Objet de la demande
                      </label>
                      <select
                        id="contact-subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="form-input"
                      >
                        <option value="general">Renseignement général</option>
                        <option value="membership">Adhésion & Statut membre</option>
                        <option value="partnership">Partenariat entreprise & Stages</option>
                        <option value="donation">Mécénat & Bourses d'excellence</option>
                        <option value="press">Presse & Relations publiques</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-ink mb-1.5">
                        Téléphone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="+237 6..."
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-ink mb-1.5">
                      Votre message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      placeholder="Décrivez votre besoin ou proposition..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="form-input resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary py-3 text-sm font-semibold shadow-md mt-2"
                  >
                    Envoyer ma demande
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* ─── FAQ Section ─── */}
        <div className="mt-16 pt-12 border-t border-ink/10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-gi-deep dark:text-gi uppercase tracking-wider">Réponses Rapides</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink font-serif mt-1">
              Foire Aux Questions
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {faqList.map((item, idx) => (
              <div key={idx} className="card-panel p-6 bg-paper-2 border border-ink/10">
                <h3 className="text-base font-bold text-ink mb-2">
                  {item.q}
                </h3>
                <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
