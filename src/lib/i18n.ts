export type Locale = "fr" | "en";

export const locales: Locale[] = ["fr", "en"];

export type Dictionary = typeof fr;

export const fr = {
  skipLink: "Aller au contenu / Skip to content",
  brand: "E-PORIKK",
  brandFull: "Etudiants Polytechniciens Originaires du KOUNG-KHI",
  nav: {
    home: "Accueil",
    about: "À propos",
    projects: "Projets phares",
    goodies: "Goodies",
    login: "Se connecter",
    join: "Devenir membre",
    board: "Bureau",
    support: "Nous soutenir",
    events: "Événements",
    contact: "Contact",
  },
  events: {
    title: "Événements à venir",
  },
  home: {
    missionVisionHeadline:
      "L'excellence au service de nos racines — bâtir l'avenir, honorer nos origines.",
    missionVisionBanner: {
      line1: "Fédérer l'excellence polytechnique des",
      line1Highlight: "5 groupements du Koung-Khi",
      line2: "Bandjoun · Bayangam · Batoufam · Bandrefam · Bangang-Fondji — ENSPY Yaoundé.",
    },
    impactStrip: {
      eyebrow: "Bilan 2026 & Perspectives 2026/2027",
      stats: [
        { value: "4", label: "chantiers majeurs livrés en 2026" },
        { value: "5", label: "axes stratégiques 2026/2027" },
        { value: "100%", label: "retours positifs en stage (SABC & Afriland)" },
      ],
    },
  },
  hero: {
    tagline: "Excellence · Solidarité · Intégrité",
    title: "Unir les étudiants polytechniciens",
    titleHighlight: "originaires du Koung-Khi",
    subtitle: "L'excellence au service de nos racines :",
    subtitleHighlight: "bâtir l'avenir, honorer nos origines",
    note: "Bandjoun, Bayangam, Batoufam, Bandrefam et Bangang-Fondji réunis à l'ENSPY Yaoundé.",
    join: "Devenir membre",
    projects: "Bilan & Projets 2026/2027",
  },
  gallery: {
    title: "Le club en images",
    activities: [
      { label: "Le bureau", image: "hero-bureau.2r33kbgc7z9d_.webp", note: "11ᵉ bureau exécutif" },
      { label: "Formations", image: "22.198qqarjk02o6.webp", note: "30+ formations" },
      { label: "Projets", image: "23.1j9ofmw1qr7o8.webp", note: "50+ projets open source" },
      { label: "Sessions de code", image: "24.428g0kk7fjw52.webp" },
      { label: "Partenaires", image: "21.0mx58su2tixsq.webp", note: "SimbTech…" },
      { label: "Événements", image: "20.3wc9t5ycw9yjt.webp", note: "hackathons et compétitions" },
    ],
    teamNote1: "celles et ceux qui portent le club",
    teamNote2: "une cellule par passion",
    teamNote3: "et toi, bientôt ?",
    team: [
      { label: "Président" },
      { label: "Secrétaire générale" },
      { label: "Trésorier" },
      { label: "Chef cellule formation" },
      { label: "Chef cellule projet" },
      { label: "Chef cellule communication" },
      { label: "Chef relations extérieures" },
      { label: "Chef cellule logistique" },

      { label: "Secrétaire général adjoint 1" },
      { label: "Adjoint formation" },
      { label: "Conseillère spéciale" },
    ],
  },
  stats: [
    { value: 5, suffix: "", label: "groupements du Koung-Khi" },
    { value: 4, suffix: "", label: "chantiers réalisés en 2026" },
    { value: 5, suffix: "", label: "axes Plan d'Action 2026/2027" },
    { value: 100, suffix: "%", label: "retours positifs stages 2026" },
  ],
  mission: {
    eyebrow: "Triptyque identitaire",
    title: "Notre mission",
    text: "Sise à l'ENSPY Yaoundé, l'E-PORIKK rassemble les élèves-ingénieurs originaires des cinq groupements du Koung-Khi (Bandjoun, Bayangam, Batoufam, Bandrefam, Bangang-Fondji) pour agir comme interface entre étudiants, élites locales, partenaires socio-économiques et institutions.",
    history: "Notre histoire",
    values: [
      {
        title: "Excellence",
        text: "Promouvoir la réussite académique et l'insertion professionnelle des élèves-ingénieurs du Koung-Khi à l'ENSPY.",
      },
      {
        title: "Solidarité",
        text: "Tisser un réseau fraternel entre générations, favoriser le mentorat et l'entraide inter-promotions.",
      },
      {
        title: "Intégrité",
        text: "Bâtir une association transparente, crédible et responsable, digne de la confiance des élites et des partenaires.",
      },
    ],
  },
  achievements: {
    eyebrow: "Bilan d'Activités · Exercice 2026",
    title: "Nos réalisations 2026",
    items: [
      {
        year: "7 mars 2026",
        title: "AG Constitutive à la MACBY",
        text: "Adoption des statuts, installation officielle du bureau exécutif et présentation du plan d'action à la Maison de la Culture Bandjoun de Yaoundé.",
      },
      {
        year: "2026",
        title: "Stages SABC & Afriland First Bank",
        text: "Placement de 2 élèves-ingénieurs du Koung-Khi en stage académique à la SABC et à Afriland First Bank avec 100 % de retours positifs.",
      },
      {
        year: "2026",
        title: "Légalisation à Bandjoun",
        text: "Engagement de la procédure de légalisation préfectorale au Koung-Khi pour doter l'association d'une personnalité juridique officielle.",
      },
      {
        year: "2026",
        title: "Digitalisation de l'E-PORIKK",
        text: "Déploiement du site web institutionnel (vitrine, espace membres, adhésion, actualités) et lancement de la page Facebook officielle.",
      },
      {
        year: "2026/2027",
        title: "Plan d'Action en 5 axes",
        text: "Accueil des 1ères années, Projet Excellence, Centre de préparation de Bayangam, activités sportives et banque de stages pérenne.",
      },
    ],
  },
  flagshipProjects: {
    eyebrow: "Bilan 2026 & Plan d'Action 2026/2027",
    title: "Projets réalisés & Chantiers structurants",
    intro:
      "Des réalisations concrètes livrées durant le mandat fondateur 2026 (AG Constitutive, stages en entreprise, légalisation, digitalisation) et cinq axes ambitieux pour l'exercice 2026/2027.",
    seeAll: "Voir tous les projets et le bilan",
    items: [
      {
        id: "ag-constitutive-macby-2026",
        title: "Assemblée Générale Constitutive — MACBY (Réalisé · 7 mars 2026)",
        description:
          "Acte fondateur du mandat 2026 à la Maison de la Culture Bandjoun de Yaoundé : adoption des statuts à main levée, installation formelle du bureau exécutif et dialogue avec les élites du Koung-Khi.",
        tags: ["Réalisé 2026", "Gouvernance", "MACBY Yaoundé"],
      },
      {
        id: "programme-stages-2026",
        title: "Programme de Stages Académiques : SABC & Afriland First Bank (Réalisé 2026 & Axe 5 2026/2027)",
        description:
          "Placement de 2 élèves-ingénieurs à la Société Anonyme des Brasseries du Cameroun (SABC) et à Afriland First Bank (100 % positif). Extension en banque de stages pérenne Yaoundé & Douala avec préparation CV et entretiens.",
        tags: ["Réalisé 2026", "SABC & Afriland", "Axe 5 · 2026/2027"],
      },
      {
        id: "digitalisation-eporikk-2026",
        title: "Digitalisation de l'E-PORIKK : Site Web & Réseaux (Réalisé · 2026)",
        description:
          "Création de la plateforme web officielle (vitrine, organisation, espace membres, adhésion, cotisations et actualités) et animation de la page Facebook officielle sous l'impulsion technique de la présidence.",
        tags: ["Réalisé 2026", "Numérique", "ENSPY Génie Info"],
      },
      {
        id: "legalisation-prefectorale-2026",
        title: "Procédure de Légalisation Préfectorale à Bandjoun (Engagé · 2026)",
        description:
          "Dossier administratif déposé auprès de la préfecture du département du Koung-Khi pour reconnaître la personnalité juridique de l'association, signer des conventions et gérer comptes et subventions en toute transparence.",
        tags: ["Bilan 2026", "Légalité", "Préfecture Bandjoun"],
      },
      {
        id: "centre-prepa-bayangam-2027",
        title: "Centre de Préparation aux Concours à Bayangam (Axe 3 · Sept. 2027)",
        description:
          "Ouverture prévue en septembre 2027 (préparation concours 2028) en partenariat avec la mairie et les élites locales : local fourni par les partenaires, encadrement pédagogique et supports assurés par l'E-PORIKK.",
        tags: ["Plan 2026/2027", "Bayangam", "Partenariat Mairie"],
      },
      {
        id: "projet-excellence-2027",
        title: "Projet Excellence : Sensibilisation au Concours ENSPY (Axe 2 · Fév.–Mars 2027)",
        description:
          "Descente d'orientation dans les établissements secondaires ciblés du Koung-Khi auprès des futurs bacheliers scientifiques pour élargir le vivier de talents du département à Polytechnique.",
        tags: ["Plan 2026/2027", "Lycées Koung-Khi", "Orientation"],
      },
      {
        id: "accueil-1a-et-sport-2026-2027",
        title: "Accueil des 1ères Années, Activités Sportives & Conférence Entrepreneurs (Axes 1 & 4)",
        description:
          "Intégration des nouveaux admis le 06 decembre  2026 au MACBY, tournois sportifs inter-associations à l'ENSPY (janv.–mai 2027) et Conférence des jeunes entrepreneurs du Koung-Khi.",
        tags: ["Plan 2026/2027", "Cohésion", "Entrepreneuriat"],
      },
    ],
  },
  executiveBoard: {
    eyebrow: "Gouvernance et pilotage",
    title: "Le bureau exécutif",
    intro:
      "Une équipe mobilisée pour assurer la gouvernance, la coordination des actions et la représentation d'E-PORIKK.",
    whatsappCta: "Contacter le membre",
    defaultWhatsApp: "237600000000",
    whatsappMessage: "Bonjour {name}, je souhaite échanger avec le bureau E-PORIKK au sujet de : ",
    members: [
      {
        name: "DJOMO NOUAYOU Céleste Bryan",
        role: "Président (Mandat 2026)",
        bio: "Élève-Ingénieur en Génie Informatique (4ème année, ENSPY). Pilote le mandat fondateur 2026, la transformation digitale et le Plan d'Action 2026/2027.",
      },
      {
        name: "Aline Fongang",
        role: "Secrétaire générale",
        bio: "Coordination des instances et rigueur organisationnelle.",

      },
      {
        name: "Loïc Tchoumi",
        role: "Trésorier",
        bio: "Transparence financière et gestion des ressources.",

      },
      {
        name: "Yannick Mballa",
        role: "Chef cellule formation",
        bio: "Parcours de montée en compétences et accompagnement des membres.",

      },
      {
        name: "Kevin Nlend",
        role: "Chef cellule projet",
        bio: "Déploiement des projets phares et impact sur le terrain.",

      },
      {
        name: "Mireille Kamga",
        role: "Chef cellule communication",
        bio: "Image, visibilité et mobilisation autour d'E-PORIKK.",

      },
      {
        name: "Nadège Foko",
        role: "Chef relations extérieures",
        bio: "Partenariats institutionnels et lien avec la diaspora.",

      },
      {
        name: "Estelle Kotto",
        role: "Chef cellule logistique",
        bio: "Organisation matérielle des événements et activités.",

      },
      {
        name: "Cédric Mbarga",
        role: "Secrétaire général adjoint 1",
        bio: "Appui à la coordination et au suivi des décisions.",

      },
      {
        name: "Aïcha Ekotto",
        role: "Secrétaire générale adjoint 2",
        bio: "Support administratif et fluidité des échanges.",
      },
      {
        name: "Marius Njoya",
        role: "Trésorier adjoint",
        bio: "Contrôle et suivi des opérations financières.",
      },
      {
        name: "Benoît Kamga",
        role: "Adjoint formation",
        bio: "Co-animation des parcours d'accompagnement des membres.",

      },
      {
        name: "Inès Nanga",
        role: "Adjoint projet",
        bio: "Co-pilotage des initiatives à impact.",
      },
      {
        name: "Grace Mvondo",
        role: "Adjointe communication",
        bio: "Production de contenus et animation des canaux.",
      },
      {
        name: "Pauline Talla",
        role: "Adjointe relations extérieures",
        bio: "Relais partenariats et mobilisation externe.",
      },

      {
        name: "Sarah Tchinda",
        role: "Conseillère spéciale",
        bio: "Conseil stratégique et appui à la direction.",

      },
    ],
  },
  projects: {
    eyebrow: "Impact & territoire",
    title: "Nos projets phares",
    seeAll: "Tout voir",
    watchVideo: "Voir la vidéo",
    close: "Fermer",
    gandalModalTitle: "Gandal, le datacenter académique",
    gandalModalText:
      "La preuve que la théorie apprise en amphi devient une infrastructure réelle entre les mains d'étudiants déterminés — un datacenter 100 % pensé, câblé et déployé par des polytechniciens, au service de toute une communauté étudiante.",
    status: {
      done: "Terminé",
      progress: "En cours",
      prototype: "Prototype",
    },
    pageTitle: "Réalisations 2026 & Plan d'Action 2026/2027",
    pageIntro:
      "Bilan complet de l'exercice fondateur 2026 (AG Constitutive à la MACBY, stages SABC et Afriland First Bank, légalisation préfectorale à Bandjoun, site web officiel) et feuille de route 2026/2027 pour les cinq groupements du Koung-Khi.",
    stats: ["4 chantiers livrés en 2026", "5 axes 2026/2027", "5 groupements du Koung-Khi"],
    githubIntro: "",
    github: "",
    filterAll: "Tous",
    items: [],
  },
  scrapbook: {
    title: "Le club, en vrac",
  },
  cta: {
    title: "Rejoignez E-PORIKK",
    text: "Rejoignez une communauté d'étudiants, de diplômés et de sympathisants engagés pour le développement du Koung-Khi, l'excellence académique et les initiatives collectives.",
    join: "Soumettre une demande d'adhésion",
    write: "Écrire au bureau",
    address: "Communauté · Koung-Khi & diaspora",
    email: "Courriel : contact@eporikk.org",
    website: "E-PORIKK — Etudiants Polytechniciens du Koung-Khi",
  },
  footer: {
    partners: "Nos partenaires",
    siteNav: "Le site",
    copyright: "© 2026 E-PORIKK. Tous droits réservés.",
  },
  about: {
    pageEyebrow: "E-PORIKK",
    pageTitle: "Notre identité, notre cap",
    pageIntro:
      "Histoire, mission, vision et valeurs : découvrez ce qui fonde E-PORIKK et la direction que nous prenons pour le Koung-Khi.",
    pageAnchors: [
      { id: "histoire", label: "Notre histoire" },
      { id: "realisations", label: "Réalisations" },
      { id: "mission", label: "Mission & vision" },
      { id: "valeurs", label: "Valeurs" },
      { id: "direction", label: "Direction" },
      { id: "bureau", label: "Bureau" },
    ],
    impact: {
      eyebrow: "Bilan 2026 en chiffres",
      title: "Des bases solides pour le Koung-Khi",
      stats: [
        { value: "5", label: "groupements : Bandjoun, Bayangam, Batoufam, Bandrefam, Bangang-Fondji" },
        { value: "4", label: "chantiers structurants livrés durant le mandat 2026" },
        { value: "5 axes", label: "au Plan d'Action 2026/2027 (stages, prépa, sport, accueil)" },
      ],
    },
    achievements: {
      sectionLabel: "Bilan d'Activités 2026 & Perspectives",
      title: "Nos réalisations & engagements",
      intro: "Le bilan concret du mandat fondateur 2026 présenté aux élites et parrains du Koung-Khi, et les chantiers engagés pour 2026/2027.",
      items: [
        {
          year: "7 mars 2026",
          title: "Assemblée Générale Constitutive à la MACBY",
          text: "Adoption des statuts, installation officielle du bureau exécutif en présence des membres fondateurs et présentation publique du plan d'action à la Maison de la Culture Bandjoun de Yaoundé.",
        },
        {
          year: "2026",
          title: "Programme de stages académiques : SABC & Afriland First Bank",
          text: "Placement de 2 élèves-ingénieurs du Koung-Khi à la Société Anonyme des Brasseries du Cameroun (SABC) et à Afriland First Bank grâce à l'appui des élites — 100 % de retours positifs.",
        },
        {
          year: "2026",
          title: "Procédure de légalisation préfectorale à Bandjoun",
          text: "Démarche engagée à la préfecture du département du Koung-Khi pour doter l'association de la personnalité juridique, conclure des conventions formelles et sécuriser la gestion financière.",
        },
        {
          year: "2026",
          title: "Transformation digitale & site web officiel E-PORIKK",
          text: "Mise en ligne de la vitrine institutionnelle (espace membres, adhésion, actualités, contact) et déploiement de la page Facebook officielle sous l'impulsion technique de la présidence.",
        },
        {
          year: "2026 / 2027",
          title: "Plan d'Action 2026/2027 en 5 axes + Conférence Entrepreneurs",
          text: "Accueil des 1ères années (22 nov. 2026 à NK Hotel), Projet Excellence dans les lycées, Centre de prépa aux concours à Bayangam (sept. 2027), tournois sportifs inter-associations et banque de stages Yaoundé/Douala.",
        },
      ],
    },
    story: {
      sectionLabel: "Notre histoire",
      title: "Des racines solides, une vision audacieuse",
      lead: "Née à l'ENSPY Yaoundé, l'E-PORIKK fédère les élèves-ingénieurs originaires des cinq groupements du Koung-Khi : Bandjoun, Bayangam, Batoufam, Bandrefam et Bangang-Fondji.",
      milestones: [
        {
          title: "Une interface au service du Koung-Khi",
          text: "Née d'une volonté partagée de bâtir un cadre structuré d'entraide, de valorisation des talents et de rayonnement du département, l'E-PORIKK relie les élèves-ingénieurs, les élites locales, les partenaires socio-économiques et les institutions académiques.",
        },
        {
          title: "7 mars 2026 : l'acte fondateur à la MACBY",
          text: "Réunis à la Maison de la Culture Bandjoun de Yaoundé, les étudiants, membres fondateurs et élites ont adopté les statuts, installé officiellement le bureau exécutif du mandat 2026 présidé par DJOMO NOUAYOU Céleste Bryan et validé la feuille de route.",
        },
        {
          title: "2026 : des résultats tangibles dès la première année",
          text: "En quelques mois, le bureau a concrétisé le placement de deux stagiaires à la SABC et à Afriland First Bank (100 % positif), engagé la légalisation préfectorale à Bandjoun et déployé la vitrine digitale ainsi que la présence sur les réseaux sociaux.",
        },
        {
          title: "2026/2027 : passer à l'échelle",
          text: "Le cap est désormais fixé sur six priorités : accueil des 1ères années à NK Hotel, Projet Excellence dans les lycées, ouverture d'un centre de prépa à Bayangam, activités sportives inter-associations, conférence des jeunes entrepreneurs et banque de stages pérenne.",
        },
      ],
      closing:
        "« L'excellence au service de nos racines — bâtir l'avenir, honorer nos origines. »",
    },
    missionBlock: {
      sectionLabel: "Notre mission",
      title: "Servir, transmettre, élever",
      quote:
        "« Servir le Koung-Khi, transmettre notre héritage et élever chaque jeune vers l'excellence — où qu'il se trouve. »",
      footer:
        "Notre approche est concrète, ancrée dans la culture et orientée vers des résultats mesurables pour nos membres et notre territoire.",
      pillars: [
        {
          title: "Valoriser et transmettre la culture du Koung-Khi",
          text: "Préserver et faire rayonner les langues, les traditions, les savoir-faire et l'histoire de nos villages. À travers des événements, des contenus numériques et des actions culturelles, nous œuvrons pour que notre héritage ne se perde pas, mais se transmette aux générations futures.",
        },
        {
          title: "Soutenir l'excellence et l'insertion des jeunes",
          text: "Accompagner les étudiants et jeunes diplômés dans leur parcours académique et professionnel. Bourses, stages, mentorat, mise en réseau : nous créons des passerelles entre les membres et les opportunités.",
        },
        {
          title: "Fédérer et unir la communauté",
          text: "Créer un cadre de solidarité, d'entraide et de fraternité où chaque membre, où qu'il soit, se sente partie prenante d'une même famille. Une communauté soudée, active et fière de ses racines.",
        },
      ],
    },
    visionBlock: {
      sectionLabel: "Notre vision",
      title: "Devenir le Top 1",
      quote:
        "« Faire d'E-PORIKK l'association la plus respectée et la plus convoitée du Cameroun, et un modèle pour la diaspora du Koung-Khi. »",
      intro:
        "Nous voulons faire d'E-PORIKK l'association la plus respectée et la plus convoitée de la nation camerounaise par nos actions, et un modèle pour la diaspora du Koung-Khi.",
      paragraphs: [
        "Nous croyons en une communauté portée par des hommes et des femmes d'exception — polytechniciens formés avec rigueur, fiers de leurs racines et engagés pour le développement du Koung-Khi.",
        "E-PORIKK ambitionne un impact durable : bourses, formations, infrastructures et projets qui transforment concrètement la vie des jeunes, ici comme dans la diaspora.",
      ],
      ambitions: [
        "Une association incontournable : consultée par les autorités, sollicitée par les partenaires, présente là où les décisions se prennent.",
        "Un réseau puissant : des membres actifs, engagés, fiers d'appartenir à une institution qui compte.",
        "Un impact durable : des bourses, des formations, des infrastructures, des projets qui transforment la vie des jeunes du Koung-Khi.",
        "Une marque rayonnante : une identité forte, une présence médiatique, une capacité à mobiliser au-delà de nos frontières.",
        "Un patrimoine bâti : un centre culturel, un institut de formation, un siège digne de notre ambition.",
      ],
      closing:
        "Notre vision n'est pas un rêve lointain. C'est un cap. Et chaque action que nous posons aujourd'hui nous en rapproche.",
    },
    valuesBlock: {
      sectionLabel: "Nos valeurs",
      title: "Ce qui nous guide",
      subtitle: "Six principes qui orientent chaque décision, chaque projet et chaque engagement au sein d'E-PORIKK.",
      badge: "L'ADN E-PORIKK",
      items: [
        {
          title: "Excellence",
          text: "Nous visons le plus haut niveau dans tout ce que nous entreprenons. Que ce soit dans nos études, nos projets ou nos événements, nous refusons la médiocrité.",
        },
        {
          title: "Solidarité active",
          text: "Nous ne nous contentons pas de paroles. Nous agissons concrètement pour soutenir nos membres, nos familles et notre communauté.",
        },
        {
          title: "Fierté culturelle",
          text: "Nous sommes fiers de nos racines, de nos langues, de nos traditions. Nous les portons avec dignité et les faisons rayonner partout où nous sommes.",
        },
        {
          title: "Innovation",
          text: "Nous croyons au pouvoir des idées nouvelles et des outils modernes pour servir notre cause. Technologies, projets audacieux, méthodes nouvelles : nous explorons, nous testons, nous avançons.",
        },
        {
          title: "Transparence et rigueur",
          text: "Nous gérons nos ressources avec sérieux et honnêteté. Chaque cotisation, chaque don, chaque contribution est respecté et utilisé à bon escient.",
        },
        {
          title: "Engagement",
          text: "Nous attendons de chaque membre une implication réelle et sincère. L'association ne vit que par l'engagement de tous.",
        },
      ],
    },
    leadership: {
      sectionLabel: "Direction exécutive",
      title: "Bureau exécutif",
      subtitle: "Découvrez les responsabilités stratégiques et opérationnelles des membres qui pilotent les missions d'E-PORIKK.",
      linkedinCta: "Profil LinkedIn",
      whatsappCta: "WhatsApp",
      members: [
        {
          shortName: "Céleste Bryan",
          name: "DJOMO NOUAYOU Céleste Bryan",
          role: "Président (Mandat 2026-2027)",
          roleBadge: "PRÉS.",

          bio: "Élève-Ingénieur en Génie Informatique (4ème année, ENSPY). Il conduit le mandat  2026-2027, le pilotage des chantiers auprès des élites et parrains, ainsi que la transformation digitale de l'association.",
          credential: "Génie Informatique 4A ENSPY · Président E-PORIKK 2026",
          linkedin: "",
        },
        {
          shortName: "KEVIN",
          name: "DJOMO KEVIN",
          role: "Vice-President 1",
          roleBadge: "V.PRES 1.",

          bio: "Veille à la transparence financière et à l'optimisation des ressources au profit des bourses, des événements et des projets structurants.",
          credential: "Trésorier · Transparence & ressources",
          linkedin: "",
        },
        {
          shortName: "JOYCE",
          name: "MEWA NGNOCHE JOYCE",
          role: "Vice-President 1",
          roleBadge: "V.PRES 2.",

          bio: "Veille à la transparence financière et à l'optimisation des ressources au profit des bourses, des événements et des projets structurants.",
          credential: "Trésorier · Transparence & ressources",
          linkedin: "",
        },
        {
          shortName: "DILAN",
          name: "KEMGNE FOTSO CLAUDE DILAN",
          role: "Secrétaire générale",
          roleBadge: "S.G.",

          bio: "Assure la coordination des instances, la fluidité des échanges internes et la rigueur documentaire qui soutient le fonctionnement de l'association.",
          credential: "Génie Informatique 4A ENSPY · Secrétaire générale  E-PORIKK 2026-2027",
          linkedin: "",
        },
        
        {
          shortName: "JENIFFER",
          name: "KOUONTCHOU NIEM JNIFFER",
          role: "Tresoriere",
          roleBadge: "TRES.",

          bio: "Veille à la transparence financière et à l'optimisation des ressources de L'EPORIKK ",
          credential: "Génie Civil 4A ENSPY · Tresoriere  E-PORIKK 2026-2027",
          linkedin: "",
        },
        {
          shortName: "Kevin",
          name: "Kevin Nlend",
          role: "Chef cellule projet",
          roleBadge: "PROJ.",

          bio: "Transforme les idées collectives en initiatives à impact, en lien avec les besoins du Koung-Khi et les priorités de l'association.",
          credential: "Cellule projet · Impact & innovation",
          linkedin: "",
        },
        {
          shortName: "FREEDY-JULIO ",
          name: "TAGNE TEGUEO KUATE FREEDY-JULIO",
          role: "Censeur",
          roleBadge: "C.S",

          bio: "Élève-Ingénieur en Génie Informatique (4ème année, ENSPY).  Veille au respect des statuts , du reglement interieur et des principes ethiques de l'EPORIKK. Assure le suivi de la discipline,  previent  les derives organisationnelles et contribue a la transparence, a la cohesion et au bon fontionnement des instances dirigeantes.",
          credential: "Génie Informatique 4A ENSPY · Censeur E-PORIKK 2026",
          linkedin: "",
        },
      ],
    },
  },
  goodies: {
    title: "Les goodies du club",
    intro:
      "Le t-shirt qu'on porte aux lors de nos conferences , les stickers qui finissent sur tous les laptops de l'école. Fabriqués par le club, pour le club — et ce qu'ils rapportent finance les activités.",
    badge: "Sur commande · paiement Mobile Money · retrait au local",
    process:
      "Tout se fait sur commande : on lance l'impression quand le lot est complet, et tu reçois un message dès que la tienne t'attend au local.",
    empty: "Rien en vente pour le moment. Le Bureau prépare la prochaine série — repasse bientôt.",
    loading: "Chargement du catalogue…",
  },
  membership: {
    overview: {
      title: "Devenir membre",
      intro:
        "E-PORIKK est une association : nous fédérons, accompagnons et agissons ensemble pour le Koung-Khi. Choisissez le statut qui vous correspond.",
      types: [
        {
          id: "actif",
          label: "Membre actif",
          title: "Engagement & gouvernance",
          description:
            "Pour les polytechniciens et sympathisants qui participent aux activités, aux projets et à la vie de l'association.",
          whatsappGroup: "Groupe WhatsApp : EPORIKK",
        },
        {
          id: "sympathisant",
          label: "Membre sympathisant",
          title: "Communauté élargie",
          description:
            "Pour rester informé, soutenir la cause et partager la fierté du Koung-Khi sans obligation de participation active.",
          whatsappGroup: "Groupe WhatsApp : Koung-Khi and all",
        },
      ],
      benefitsTitle: "Avantages de l'adhésion",
      benefits: [
        "Accès aux groupes WhatsApp selon votre statut",
        "Participation aux événements culturels et au Festival Racines",
        "Orientation vers la Fondation E-PORIKK (bourses, stages, aide scolaire)",
        "Réseau d'entraide entre membres et diaspora",
        "Visibilité sur les projets phares et les appels à contribution",
        "Représentation collective du Koung-Khi",
      ],
    },
    stepsLabel: "Étapes d'adhésion",
    step1Short: "Étape 1",
    step2Short: "Étape 2",
    step3Short: "Étape 3",
    joinPageTitle: "Rejoindre E-PORIKK",
    joinTitle: "Finaliser mon adhésion",
    joinIntro:
      "Remplis la fiche, choisis un mot de passe, rejoins la communauté. Quelques minutes, et tu es des nôtres.",
    welcomeTitle: "Bienvenue dans E-PORIKK",
    welcomeIntro:
      "Ta fiche est enregistrée. Choisis un mot de passe pour accéder à ton espace membre.",
    paymentTitle: "Cotisation",
    paymentIntro:
      "Règle ta cotisation pour soutenir les projets et les actions de l'association. Le montant te sera confirmé par le bureau.",
    saveApplication: "Enregistrer les corrections",
    lastName: "Nom",
    firstName: "Prénom",
    birthDate: "Date de naissance",
    level: "Niveau",
    sex: "Sexe",
    sexM: "Homme",
    sexF: "Femme",
    matricule: "Matricule (facultatif)",
    email: "Adresse e-mail",
    phone: "Téléphone",
    phoneHint: "Inutile d'écrire +237, on s'en occupe.",
    phonePlaceholder: "6XX XX XX XX",
    department: "Département",
    choose: "Choisir…",
    continue: "Continuer",
    sending: "Envoi…",
    password: "Définir un mot de passe",
    passwordHint: "Au moins 10 caractères. Une phrase vaut mieux qu'un mot.",
    passwordConfirm: "Confirmer le mot de passe",
    createAccount: "Créer mon compte",
    creating: "Création…",
    editApplication: "← Corriger ma fiche",
    operator: "Opérateur Mobile Money",
    paymentPhone: "Numéro Mobile Money",
    payFees: "Payer les frais d'adhésion",
    paymentLoginRequired: "Connecte-toi pour régler tes frais d'adhésion.",
    paymentStarted: "Demande de paiement envoyée. Valide la transaction sur ton téléphone.",
    passwordTooShort: "Le mot de passe doit contenir au moins 10 caractères.",
    passwordMismatch: "Les deux mots de passe ne correspondent pas.",
    errorGeneric: "Une erreur est survenue. Réessaie dans un instant.",
  },
  login: {
    title: "Connexion",
    titleLead: "Connexion",
    titleTrail: "",
    intro: "Connecte-toi avec ton adresse e-mail et ton mot de passe.",
    email: "Adresse e-mail",
    password: "Mot de passe",
    submit: "Se connecter",
    showPassword: "Afficher",
    hidePassword: "Masquer",
    forgot: "Mot de passe oublié ?",
    noAccount: "Pas encore membre ?",
    joinLink: "Devenir membre",
    errorGeneric: "Connexion impossible. Vérifie tes identifiants.",
  },
  forgotPassword: {
    title: "Mot de passe oublié",
    intro: "On t'envoie un code à six chiffres. Il est valable cinq minutes.",
    email: "Adresse e-mail",
    submit: "Recevoir un code",
    back: "← Retour à la connexion",
    success: "Si cette adresse existe, un code vient de t'être envoyé.",
    errorGeneric: "Impossible d'envoyer le code pour le moment.",
  },
};

export const en: Dictionary = {
  ...fr,
  skipLink: "Skip to content",
  brandFull: "Polytechnic Students from KOUNG-KHI",
  nav: {
    home: "Home",
    about: "About",
    board: "Board",
    projects: "Flagship projects",
    goodies: "Goodies",
    login: "Sign in",
    join: "Become a member",
    support: "Support us",
    events: "Events",
    contact: "Contact",
  },
  events: {
    title: "Upcoming events",
  },
  home: {
    missionVisionHeadline:
      "Excellence in service of our roots — building the future, honoring our origins.",
    missionVisionBanner: {
      line1: "Unite polytechnic excellence across the",
      line1Highlight: "5 Koung-Khi communities",
      line2: "Bandjoun · Bayangam · Batoufam · Bandrefam · Bangang-Fondji — ENSPY Yaoundé.",
    },
    impactStrip: {
      eyebrow: "2026 Report & 2026/2027 Action Plan",
      stats: [
        { value: "4", label: "major 2026 milestones delivered" },
        { value: "5", label: "2026/2027 strategic axes" },
        { value: "100%", label: "positive internship feedback (SABC & Afriland)" },
      ],
    },
  },
  hero: {
    tagline: "Excellence · Solidarity · Integrity",
    title: "Uniting polytechnic students",
    titleHighlight: "from Koung-Khi",
    subtitle: "Excellence in service of our roots:",
    subtitleHighlight: "building the future, honoring our origins",
    note: "Bandjoun, Bayangam, Batoufam, Bandrefam & Bangang-Fondji together at ENSPY Yaoundé.",
    join: "Become a member",
    projects: "2026 Report & 2026/2027 Plan",
  },
  gallery: {
    ...fr.gallery,
    title: "The club in pictures",
    activities: [
      { label: "The board", image: "hero-bureau.2r33kbgc7z9d_.webp", note: "11th executive board" },
      { label: "Training", image: "22.198qqarjk02o6.webp", note: "30+ workshops" },
      { label: "Projects", image: "23.1j9ofmw1qr7o8.webp", note: "50+ open source projects" },
      { label: "Code sessions", image: "24.428g0kk7fjw52.webp" },
      { label: "Partners", image: "21.0mx58su2tixsq.webp", note: "SimbTech…" },
      { label: "Events", image: "20.3wc9t5ycw9yjt.webp", note: "hackathons & competitions" },
    ],
    teamNote1: "those who carry the club",
    teamNote2: "one cell per passion",
    teamNote3: "you next?",
    team: fr.gallery.team.map((m, i) => ({
      ...m,
      label: [
        "President",
        "General Secretary",
        "Treasurer",
        "Head of training",
        "Head of projects",
        "Head of communications",
        "Head of external relations",
        "Head of logistics",

        "Deputy General Secretary",
        "Deputy training",
        "Special advisor",
      ][i],
    })),
  },
  stats: [
    { value: 5, suffix: "", label: "Koung-Khi communities" },
    { value: 4, suffix: "", label: "2026 milestones delivered" },
    { value: 5, suffix: "", label: "2026/2027 Action Plan axes" },
    { value: 100, suffix: "%", label: "positive internship feedback" },
  ],
  mission: {
    eyebrow: "Core values triptych",
    title: "Our mission",
    text: "Based at ENSPY Yaoundé, E-PORIKK brings together engineering students from the five Koung-Khi communities (Bandjoun, Bayangam, Batoufam, Bandrefam, Bangang-Fondji) as a bridge between students, local elites, socioeconomic partners and academic institutions.",
    history: "Our story",
    values: [
      {
        title: "Excellence",
        text: "Promote academic achievement and career integration for Koung-Khi engineering students at ENSPY.",
      },
      {
        title: "Solidarity",
        text: "Build a brotherly network across generations, fostering mentoring and cross-cohort support.",
      },
      {
        title: "Integrity",
        text: "Build a transparent, credible and accountable association worthy of our elites' and partners' trust.",
      },
    ],
  },
  achievements: {
    eyebrow: "2026 Activity Report",
    title: "Our 2026 achievements",
    items: [
      {
        year: "Mar 7, 2026",
        title: "Constitutive General Assembly at MACBY",
        text: "Bylaws adopted, executive board formally installed and action plan presented at Bandjoun Cultural House in Yaoundé.",
      },
      {
        year: "2026",
        title: "SABC & Afriland First Bank Internships",
        text: "Placed 2 Koung-Khi engineering students at SABC and Afriland First Bank with 100% positive feedback.",
      },
      {
        year: "2026",
        title: "Prefectural Legalization in Bandjoun",
        text: "Formal legalization process initiated at the Koung-Khi Prefecture to grant official legal standing.",
      },
      {
        year: "2026",
        title: "Digitalization of E-PORIKK",
        text: "Launch of the official institutional website (member portal, onboarding, news) and official Facebook page.",
      },
      {
        year: "2026/2027",
        title: "5-Axis Action Plan",
        text: "Freshmen welcome, Excellence Project, Bayangam prep center, inter-association sports & permanent internship bank.",
      },
    ],
  },
  flagshipProjects: {
    ...fr.flagshipProjects,
    eyebrow: "2026 Report & 2026/2027 Plan",
    title: "Completed projects & strategic pillars",
    intro:
      "Concrete milestones delivered during the founding 2026 term and five structured action axes for 2026/2027.",
    seeAll: "View all projects & report",
    items: [
      {
        id: "ag-constitutive-macby-2026",
        title: "Constitutive General Assembly — MACBY (Delivered · Mar 7, 2026)",
        description:
          "Founding milestone at Maison de la Culture Bandjoun de Yaoundé: bylaws adopted, executive board installed, and dialogue with Koung-Khi elites.",
        tags: ["Delivered 2026", "Governance", "MACBY Yaoundé"],
      },
      {
        id: "programme-stages-2026",
        title: "Academic Internship Program: SABC & Afriland First Bank (2026 & Axis 5)",
        description:
          "Placed 2 engineering students at SABC and Afriland First Bank (100% positive feedback), expanding into a permanent Yaoundé & Douala internship bank.",
        tags: ["Delivered 2026", "SABC & Afriland", "Axis 5"],
      },
      {
        id: "digitalisation-eporikk-2026",
        title: "E-PORIKK Digitalization: Website & Social Media (Delivered · 2026)",
        description:
          "Launch of the official institutional web platform (member space, applications, news, contact) and Facebook page led by our Computer Engineering presidency.",
        tags: ["Delivered 2026", "Digital", "ENSPY CS"],
      },
      {
        id: "legalisation-prefectorale-2026",
        title: "Prefectural Legalization in Bandjoun (Initiated · 2026)",
        description:
          "Official registration initiated at the Koung-Khi Prefecture in Bandjoun to enable formal agreements, banking, grants and public/private partnerships.",
        tags: ["2026 Report", "Legal", "Bandjoun Prefecture"],
      },
      {
        id: "centre-prepa-bayangam-2027",
        title: "Competitive Exam Prep Center in Bayangam (Axis 3 · Sept. 2027)",
        description:
          "Opening September 2027 in partnership with Bayangam City Hall and local elites: venue provided locally, teaching and coaching managed by E-PORIKK.",
        tags: ["2026/2027 Plan", "Bayangam", "City Partnership"],
      },
      {
        id: "projet-excellence-2027",
        title: "Excellence Project: ENSPY Entrance Outreach (Axis 2 · Feb–Mar 2027)",
        description:
          "Outreach tour across target high schools in Koung-Khi to guide science seniors toward the ENSPY entrance exam and engineering tracks.",
        tags: ["2026/2027 Plan", "High Schools", "Mentoring"],
      },
      {
        id: "accueil-1a-et-sport-2026-2027",
        title: "Freshmen Welcome, Inter-Association Sports & Entrepreneurs Conference",
        description:
          "1st-year welcome at NK Hotel la Résidence (Nov 22, 2026), ENSPY sports tournaments (Jan–May 2027), and Koung-Khi Young Entrepreneurs Conference.",
        tags: ["2026/2027 Plan", "Cohesion", "Entrepreneurship"],
      },
    ],
  },
  executiveBoard: {
    ...fr.executiveBoard,
    title: "Executive board",
    intro: "Meet the executive board. Contact the relevant member directly on WhatsApp.",
    whatsappCta: "Contact on WhatsApp",
    whatsappMessage: "Hello {name}, I would like to reach the E-PORIKK board about: ",
  },
  projects: {
    ...fr.projects,
    pageTitle: "2026 Achievements & 2026/2027 Action Plan",
    pageIntro:
      "Full 2026 activity report (MACBY Constitutive Assembly, SABC & Afriland First Bank internships, Bandjoun legalization, digital platform) and 2026/2027 roadmap across all five Koung-Khi communities.",
    stats: ["4 delivered in 2026", "5 axes for 2026/2027", "5 Koung-Khi communities"],
    items: [],
  },
  scrapbook: { title: "Club life, unfiltered" },
  cta: {
    ...fr.cta,
    title: "Join E-PORIKK",
    text: "Active or supporting member: join a community committed to Koung-Khi.",
    join: "Become a member",
    email: "Email: contact@eporikk.org",
  },
  footer: {
    ...fr.footer,
    copyright: "© 2026 E-PORIKK. All rights reserved.",
  },
  about: {
    pageEyebrow: "E-PORIKK",
    pageTitle: "Our identity, our direction",
    pageIntro:
      "Story, mission, vision and values — what E-PORIKK stands for and where we are heading for Koung-Khi.",
    pageAnchors: [
      { id: "histoire", label: "Our story" },
      { id: "realisations", label: "Achievements" },
      { id: "mission", label: "Mission & vision" },
      { id: "valeurs", label: "Values" },
      { id: "direction", label: "Leadership" },
      { id: "bureau", label: "Board" },
    ],
    impact: {
      eyebrow: "2026 Report in numbers",
      title: "Strong foundations for Koung-Khi",
      stats: [
        { value: "5", label: "communities: Bandjoun, Bayangam, Batoufam, Bandrefam, Bangang-Fondji" },
        { value: "4", label: "major milestones delivered during the 2026 term" },
        { value: "5 axes", label: "in the 2026/2027 Action Plan (internships, prep center, sports, welcome)" },
      ],
    },
    achievements: {
      sectionLabel: "2026 Report & Outlook",
      title: "Our achievements & commitments",
      intro: "Concrete outcomes from the founding 2026 term presented to Koung-Khi elites and sponsors, plus the 2026/2027 roadmap.",
      items: [
        {
          year: "Mar 7, 2026",
          title: "Constitutive General Assembly at MACBY",
          text: "Adoption of bylaws, formal installation of the executive board with founding members, and presentation of the action plan at Bandjoun Cultural House in Yaoundé.",
        },
        {
          year: "2026",
          title: "Academic Internship Program: SABC & Afriland First Bank",
          text: "Placement of 2 Koung-Khi engineering students at SABC and Afriland First Bank with elite backing — 100% positive feedback.",
        },
        {
          year: "2026",
          title: "Prefectural Legalization Procedure in Bandjoun",
          text: "Administrative process launched at the Koung-Khi Prefecture to secure official legal recognition, formal agreements and transparent accounting.",
        },
        {
          year: "2026",
          title: "Digital Transformation & Official E-PORIKK Website",
          text: "Launch of the official web platform (member portal, applications, news, contact) and Facebook page.",
        },
        {
          year: "2026 / 2027",
          title: "5-Axis Action Plan + Young Entrepreneurs Conference",
          text: "1st-year welcome at NK Hotel (Nov 22, 2026), Excellence Project in high schools, Bayangam prep center (Sept 2027), inter-association sports & permanent internship bank.",
        },
      ],
    },
    story: {
      sectionLabel: "Our story",
      title: "Strong roots, a bold vision",
      lead: "Based at ENSPY Yaoundé, E-PORIKK unites engineering students from all five Koung-Khi communities: Bandjoun, Bayangam, Batoufam, Bandrefam and Bangang-Fondji.",
      milestones: [
        {
          title: "A bridge serving Koung-Khi",
          text: "Born from a shared desire to build a structured framework for mutual aid, talent development and regional outreach, E-PORIKK connects students, local elites, socioeconomic partners and academic institutions.",
        },
        {
          title: "March 7, 2026: Founding Assembly at MACBY",
          text: "At Maison de la Culture Bandjoun de Yaoundé, students, founders and elites adopted the bylaws, installed the 2026 executive board led by President DJOMO NOUAYOU Céleste Bryan, and endorsed the roadmap.",
        },
        {
          title: "2026: Tangible first-year results",
          text: "Within months, the board placed two interns at SABC and Afriland First Bank (100% positive), initiated prefectural legalization in Bandjoun, and launched the official website and social channels.",
        },
        {
          title: "2026/2027: Scaling impact",
          text: "Six priorities guide the new term: welcoming 1st-year students at NK Hotel, Excellence Project high-school outreach, Bayangam prep center, inter-association sports, young entrepreneurs conference, and a permanent internship bank.",
        },
      ],
      closing:
        "« Excellence in service of our roots — building the future, honoring our origins. »",
    },
    missionBlock: {
      sectionLabel: "Our mission",
      title: "Serve, pass on, elevate",
      quote:
        "« Serve Koung-Khi, pass on our heritage and elevate every young person toward excellence — wherever they are. »",
      footer:
        "Our approach is concrete, rooted in culture and focused on measurable outcomes for our members and our homeland.",
      pillars: [
        {
          title: "Celebrate and pass on Koung-Khi culture",
          text: "Preserve and promote our languages, traditions, know-how and village histories through events, digital content and cultural action for future generations.",
        },
        {
          title: "Support excellence and youth integration",
          text: "Guide students and young graduates through scholarships, internships, mentoring and networking — bridges between members and opportunity.",
        },
        {
          title: "Unite the community",
          text: "Build solidarity, mutual aid and fraternity so every member, wherever they are, belongs to one proud, active family.",
        },
      ],
    },
    visionBlock: {
      sectionLabel: "Our vision",
      title: "Aim for the top",
      quote:
        "« Make E-PORIKK Cameroon's most respected and sought-after association, and a model for the Koung-Khi diaspora. »",
      intro:
        "We want E-PORIKK to be Cameroon's most respected and sought-after association by its actions, and a model for the Koung-Khi diaspora.",
      paragraphs: [
        "We believe in a community driven by exceptional men and women — rigorously trained polytechnic graduates, proud of their roots and committed to Koung-Khi's development.",
        "E-PORIKK aims for lasting impact: scholarships, training, infrastructure and projects that concretely transform young lives at home and in the diaspora.",
      ],
      ambitions: [
        "An essential association: consulted by authorities, sought by partners, present where decisions are made.",
        "A powerful network: active, committed members proud to belong to an institution that matters.",
        "Lasting impact: scholarships, training, infrastructure and projects that change young lives in Koung-Khi.",
        "A radiant brand: strong identity, media presence and mobilization beyond our borders.",
        "Built heritage: a cultural center, a training institute and a headquarters worthy of our ambition.",
      ],
      closing:
        "Our vision is not a distant dream. It is our course — and every action we take today brings us closer.",
    },
    valuesBlock: {
      sectionLabel: "Our values",
      title: "What guides us",
      subtitle: "Six principles behind every decision, project and commitment at E-PORIKK.",
      badge: "E-PORIKK DNA",
      items: [
        {
          title: "Excellence",
          text: "We aim for the highest standard in studies, projects and events — we refuse mediocrity.",
        },
        {
          title: "Active solidarity",
          text: "We act concretely to support our members, families and community — not just words.",
        },
        {
          title: "Cultural pride",
          text: "We carry our roots, languages and traditions with dignity and share them wherever we are.",
        },
        {
          title: "Innovation",
          text: "New ideas and modern tools serve our cause — we explore, test and move forward.",
        },
        {
          title: "Transparency and rigor",
          text: "We manage resources honestly; every contribution is respected and used wisely.",
        },
        {
          title: "Commitment",
          text: "We expect real, sincere involvement from every member — the association lives through all of us.",
        },
      ],
    },
    leadership: {
      sectionLabel: "Executive leadership",
      title: "Executive board",
      subtitle: "Meet the members responsible for the strategic and operational missions of E-PORIKK.",
      linkedinCta: "LinkedIn profile",
      whatsappCta: "WhatsApp",
      members: fr.about.leadership.members.map((m, i) => ({
        ...m,
        role: ["President (2026 Term)", "General Secretary", "Treasurer", "Head of training", "Head of projects", "Head of external relations"][i],
        bio: [
          "4th-year Computer Engineering student at ENSPY. Leads the founding 2026 term, elite & sponsor partnerships, and E-PORIKK's digital transformation.",
          "Coordinates bodies, internal communication and documentation that keep the association running smoothly.",
          "Ensures financial transparency and sound use of resources for scholarships, events and flagship projects.",
          "Designs and delivers skills pathways for students and young graduates pursuing excellence.",
          "Turns collective ideas into high-impact initiatives aligned with Koung-Khi's needs.",
          "Builds institutional partnerships and mobilizes networks, including the diaspora, around E-PORIKK's goals.",
        ][i],
      })),
    },
  },
  goodies: {
    title: "Club goodies",
    intro:
      "The hackathon tee, the late-night coding mug, stickers on every laptop. Made by the club, for the club — sales fund our activities.",
    badge: "On order · Mobile Money · pickup at the club room",
    process:
      "Everything is pre-order: we print when the batch is full, and you get a message when yours is ready.",
    empty: "Nothing for sale right now. The board is preparing the next drop — check back soon.",
    loading: "Loading catalog…",
  },
  membership: {
    ...fr.membership,
    overview: {
      title: "Become a member",
      intro: "E-PORIKK is an association. Choose the status that fits you.",
      types: [
        {
          id: "actif",
          label: "Active member",
          title: "Engagement & governance",
          description: "For those who take part in activities, projects and association life.",
          whatsappGroup: "WhatsApp group: EPORIKK",
        },
        {
          id: "sympathisant",
          label: "Supporting member",
          title: "Wider community",
          description: "Stay informed and support Koung-Khi without mandatory active participation.",
          whatsappGroup: "WhatsApp group: Koung-Khi and all",
        },
      ],
      benefitsTitle: "Membership benefits",
      benefits: [
        "WhatsApp groups according to your status",
        "Cultural events and Racines festival",
        "E-PORIKK Foundation (scholarships, internships, school support)",
        "Mutual aid network and diaspora links",
        "Updates on flagship projects",
        "Collective representation of Koung-Khi",
      ],
    },
    joinPageTitle: "Join E-PORIKK",
    joinTitle: "Complete my membership",
    joinIntro: "Fill in the form, choose a password, join the community. A few minutes and you're in.",
    saveApplication: "Save changes",
    welcomeTitle: "Welcome to E-PORIKK",
    paymentIntro: "Your contribution supports flagship projects and the E-PORIKK Foundation.",
    lastName: "Last name",
    firstName: "First name",
    birthDate: "Date of birth",
    level: "Level",
    sex: "Gender",
    sexM: "Male",
    sexF: "Female",
    matricule: "Student ID (optional)",
    email: "Email address",
    phone: "Phone",
    phoneHint: "No need to type +237 — we'll handle it.",
    phonePlaceholder: "6XX XX XX XX",
    department: "Department",
    choose: "Choose…",
    continue: "Continue",
    sending: "Sending…",
    password: "Choose a password",
    passwordHint: "At least 10 characters. A phrase beats a single word.",
    passwordConfirm: "Confirm password",
    createAccount: "Create my account",
    creating: "Creating…",
    editApplication: "← Edit my application",
    operator: "Mobile Money operator",
    paymentPhone: "Mobile Money number",
    payFees: "Pay membership fee",
    paymentLoginRequired: "Sign in to pay your membership fee.",
    paymentStarted: "Payment request sent. Confirm the transaction on your phone.",
    passwordTooShort: "Password must be at least 10 characters.",
    passwordMismatch: "Passwords do not match.",
    errorGeneric: "Something went wrong. Try again in a moment.",
  },
  login: {
    title: "Sign in",
    titleLead: "Sign in",
    titleTrail: "",
    intro: "Sign in with your email address and password.",
    email: "Email address",
    password: "Password",
    submit: "Sign in",
    showPassword: "Show",
    hidePassword: "Hide",
    forgot: "Forgot password?",
    noAccount: "Not a member yet?",
    joinLink: "Join the club",
    errorGeneric: "Sign-in failed. Check your credentials.",
  },
  forgotPassword: {
    title: "Forgot password",
    intro: "We'll send a six-digit code. It's valid for five minutes.",
    email: "Email address",
    submit: "Send code",
    back: "← Back to sign in",
    success: "If this address exists, a code has been sent.",
    errorGeneric: "Could not send the code right now.",
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return locale === "en" ? en : fr;
}

export const GANDAL_VIDEO =
  "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7478786865630851072?compact=1";

export const SCRAPBOOK_IMAGES = [
  "01.271eybea3nm11.webp",
  "02.0rhy9845x_amz.webp",
  "03.0cf79hyk0cg1w.webp",
  "04.0hygua753vzw5.webp",
  "05.0kfkznca9y478.webp",
  "06.03j5kjgb0ntgq.webp",
  "07.3vr8agir1o2xo.webp",
  "08.1nbu09fzayk1v.webp",
  "09.3ztb5wn2n89aa.webp",
  "10.3akk8uqzdhdmr.webp",
  "11.372moujaobi4n.webp",
  "12.2rg4gy8pwi2sk.webp",
  "13.2l8llh1bbbiqe.webp",
  "14.3b9m-s6d_ocdc.webp",
  "15.02432a7d6xeft.webp",
  "16.1nncg_rc3_1ri.webp",
  "17.1u8b4w278_uhf.webp",
  "18.29-3he1mk81hf.webp",
  "19.0lc-db4o6k9jf.webp",
  "20.3wc9t5ycw9yjt.webp",
  "21.0mx58su2tixsq.webp",
  "22.198qqarjk02o6.webp",
  "23.1j9ofmw1qr7o8.webp",
  "24.428g0kk7fjw52.webp",
];

export const GITHUB_URL = "https://github.com/club-genie-informatique-enspy";
