export type EventCategory = "all" | "academique" | "culture" | "reseautage" | "carriere";

export type EventItem = {
  id: string;
  title: string;
  date: string; // ISO date YYYY-MM-DD
  time: string;
  location: string;
  category: EventCategory;
  categoryLabel: string;
  description: string;
  highlights: string[];
  speakers?: string[];
  seatsAvailable?: number;
  isUpcoming: boolean;
  registrationUrl?: string;
};

export const associationEvents: EventItem[] = [
  {
    id: "activites-sportives-2027",
    title: "Axe 4 — Activités Sportives Inter-Associations (ENSPY)",
    date: "2027-01-24",
    time: "Janvier – Mai 2027",
    location: "Terrains de l'École Nationale Supérieure Polytechnique (ENSPY) et alentours, Yaoundé",
    category: "reseautage",
    categoryLabel: "Sport & Cohésion",
    description:
      "Rencontres sportives (football, basketball, athlétisme) destinées à renforcer la fraternité entre membres E-PORIKK et à tisser des liens privilégiés avec les autres associations culturelles du campus polytechnicien.",
    highlights: ["Football, basketball & athlétisme", "Membres E-PORIKK & associations partenaires", "Cohésion & rayonnement campus"],
    seatsAvailable: 120,
    isUpcoming: true,
  },
  {
    id: "projet-excellence-lycees-2027",
    title: "Axe 2 — Projet Excellence : Sensibilisation au Concours ENSPY",
    date: "2027-02-20",
    time: "Février – Mars 2027",
    location: "Établissements secondaires ciblés du département du Koung-Khi (Bandjoun, Bayangam, Batoufam, Bandrefam, Bangang-Fondji)",
    category: "academique",
    categoryLabel: "Projet Excellence",
    description:
      "Descente de terrain des polytechniciens dans les lycées du Koung-Khi pour orienter les futurs bacheliers scientifiques sur les filières d'ingénierie et le concours d'entrée à l'ENSPY.",
    highlights: ["Orientation filières d'ingénierie", "Préparation concours ENSPY", "Vivier de talents du Koung-Khi"],
    speakers: ["DJOMO NOUAYOU Céleste Bryan (Président E-PORIKK)", "Cellule Académique & Élèves-Ingénieurs ENSPY"],
    seatsAvailable: 200,
    isUpcoming: true,
  },
  {
    id: "conference-jeunes-entrepreneurs-2027",
    title: "Conférence des Jeunes Entrepreneurs du Koung-Khi",
    date: "2027-04-17",
    time: "10h00 - 16h00",
    location: "ENSPY Yaoundé & Diffusion en direct Diaspora",
    category: "carriere",
    categoryLabel: "Entrepreneuriat",
    description:
      "Temps fort du programme 2026/2027 : retours d'expérience de jeunes entrepreneurs et d'élites du Koung-Khi sur l'innovation, la création d'entreprises technologiques et le développement local.",
    highlights: ["Retours d'entrepreneurs du Koung-Khi", "Networking avec parrains & élites", "Ateliers projets & financement"],
    seatsAvailable: 150,
    isUpcoming: true,
  },
  {
    id: "programme-stages-2026-2027",
    title: "Axe 5 — Programme Structuré de Stages Académiques (Yaoundé & Douala)",
    date: "2027-06-01",
    time: "Toute l'année 2026/2027",
    location: "Entreprises partenaires à Yaoundé & Douala (dans la continuité de la SABC et d'Afriland First Bank)",
    category: "carriere",
    categoryLabel: "Stages Académiques",
    description:
      "Institutionnalisation d'une banque de stages pérenne au profit des membres actifs en règle : identification d'offres via nos élites et parrains, préparation CV/entretiens et suivi régulier des stagiaires.",
    highlights: ["Réservé aux membres actifs à jour", "Préparation CV, lettres & entretiens", "Suivi et placement en entreprise"],
    seatsAvailable: 50,
    isUpcoming: true,
  },
  {
    id: "centre-prepa-bayangam-2027",
    title: "Axe 3 — Ouverture du Centre de Préparation aux Concours (Bayangam)",
    date: "2027-09-04",
    time: "Ouverture Septembre 2027",
    location: "Arrondissement de Bayangam (Partenariat Mairie & Élites locales)",
    category: "academique",
    categoryLabel: "Projet Structurant",
    description:
      "Inauguration du centre de préparation aux concours des grandes écoles scientifiques (concours 2028) : local mis à disposition par la mairie et les élites locales, volet pédagogique assuré par l'E-PORIKK.",
    highlights: ["Local fourni par la mairie & élites", "Encadrement & supports E-PORIKK", "Suivi des candidats du Koung-Khi"],
    seatsAvailable: 100,
    isUpcoming: true,
  },
  {
    id: "accueil-premiere-annee-2026",
    title: "Axe 1 — Accueil des Nouveaux Étudiants de 1ère Année",
    date: "2026-11-22",
    time: "Dimanche 22 novembre 2026",
    location: "NK Hotel la Résidence, Yaoundé",
    category: "reseautage",
    categoryLabel: "Intégration 1A",
    description:
      "Accueil institutionnel des élèves-ingénieurs de 1ère année originaires du Koung-Khi récemment admis à l'ENSPY : présentation de l'association, recensement formel, remise des kits d'accueil (badges, flyers, stylos) et collation.",
    highlights: ["Kits d'accueil & recensement des 1A", "Parrainage inter-promotions", "NK Hotel la Résidence, Yaoundé"],
    isUpcoming: false,
  },
  {
    id: "ag-constitutive-macby-2026",
    title: "Assemblée Générale Constitutive de l'E-PORIKK",
    date: "2026-03-07",
    time: "Samedi 7 mars 2026",
    location: "Maison de la Culture Bandjoun de Yaoundé (MACBY)",
    category: "culture",
    categoryLabel: "Acte Fondateur 2026",
    description:
      "Rencontre historique fondatrice du mandat 2026 : adoption des statuts, installation formelle du bureau exécutif en présence des membres fondateurs et présentation publique du plan d'action aux étudiants et élites.",
    highlights: ["Adoption des statuts à main levée", "Installation du bureau Mandat 2026", "Présence des élites et parrains"],
    isUpcoming: false,
  },
];

export function getEvents(): EventItem[] {
  return associationEvents;
}
