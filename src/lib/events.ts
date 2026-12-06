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
    id: "hackathon-koung-khi-2026",
    title: "Hackathon Annuel Koung-Khi : Solutions Numériques & Territoire",
    date: "2026-11-20",
    time: "08h30 - 20h00",
    location: "Amphithéâtre 200, École Nationale Supérieure Polytechnique (ENSPY), Yaoundé",
    category: "academique",
    categoryLabel: "Innovation & Tech",
    description:
      "24 heures d'émulation intensive où élèves-ingénieurs et mentors de la diaspora développent des prototypes concrets (applications de valorisation des langues locales, cartographie agricole du Koung-Khi, suivi de bourses).",
    highlights: ["Prix d'innovation 500 000 FCFA", "Mentorat par des ingénieurs diplômés", "Repas & goodies offerts"],
    speakers: ["Armand Nguema (Président E-PORIKK)", "Dr. Ing. F. Tagne (Ancien ENSPY, Dir. Systèmes Embarqués)"],
    seatsAvailable: 80,
    isUpcoming: true,
  },
  {
    id: "gala-culturel-racines-2026",
    title: "Grande Soirée Culturelle & Gala des Racines",
    date: "2026-12-12",
    time: "18h00 - 23h30",
    location: "Salle des Fêtes & Esplanade de l'ENSPY / Diffusion en direct Diaspora",
    category: "culture",
    categoryLabel: "Tradition & Célébration",
    description:
      "La grande célébration annuelle de nos identités, parures Ndop, chants traditionnels, mets du terroir et remise solennelle des Prix d'Excellence Académique aux majors de promotion originaires du département.",
    highlights: ["Défilé des étoffes royales Ndop", "Trophées d'Excellence Polytechnique", "Buffet gastronomique traditionnel"],
    seatsAvailable: 250,
    isUpcoming: true,
  },
  {
    id: "carrefour-carrieres-polytech-2027",
    title: "Forum Carrières, Stages & Mentorat avec la Diaspora",
    date: "2027-01-23",
    time: "10h00 - 16h00",
    location: "Plateforme Hybride (Campus ENSPY & Salon Virtuel International)",
    category: "carriere",
    categoryLabel: "Insertion & Stages",
    description:
      "Rencontre directe entre les étudiants en cycle ingénieur et nos anciens en poste dans les multinationales, cabinets de conseil et institutions au Cameroun, en France, au Canada et aux États-Unis.",
    highlights: ["Simulations d'entretiens techniques", "Offres de stages de fin d'études PFE", "Parrainage individuel 1-to-1"],
    speakers: ["Ingénieurs Télécoms, BTP, Data & Énergie diplômés de l'ENSPY"],
    seatsAvailable: 150,
    isUpcoming: true,
  },
  {
    id: "camp-prepa-concours-2027",
    title: "Journées d'Orientation & Séminaire Prépa Concours ENSPY",
    date: "2027-02-14",
    time: "09h00 - 15h00",
    location: "Lycée de Bandjoun & Centres relais Koung-Khi",
    category: "reseautage",
    categoryLabel: "Solidarité Lycéens",
    description:
      "Nos polytechniciens retournent sur le terrain pour animer des cours de soutien intensifs en mathématiques et physique pour les élèves de Terminale C/D/TI visant le prestigieux concours d'entrée à Polytechnique.",
    highlights: ["Distribution gratuite d'annales corrigées", "Témoignages de parcours", "Bourses de préparation"],
    seatsAvailable: 120,
    isUpcoming: true,
  },
  {
    id: "symposium-diaspora-2026-past",
    title: "Symposium Diaspora & Développement Industriel Local",
    date: "2026-08-15",
    time: "14h00 - 18h00",
    location: "Palais Polyvalent des Sports, Yaoundé",
    category: "reseautage",
    categoryLabel: "Conférence & Diaspora",
    description:
      "Restitution des projets d'adduction d'eau et de transition solaire initiés par le club E-PORIKK dans les groupements du Koung-Khi.",
    highlights: ["120 participants en présentiel", "3 partenariats signés", "Financement de 2 forages d'eau potable"],
    isUpcoming: false,
  },
];

export function getEvents(): EventItem[] {
  return associationEvents;
}
