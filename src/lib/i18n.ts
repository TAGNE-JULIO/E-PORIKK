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
      "Fédérer l'excellence polytechnique des ressortissants du Koung-Khi — de la culture à l'insertion professionnelle.",
    missionVisionBanner: {
      line1: "Fédérer l'excellence polytechnique des",
      line1Highlight: "ressortissants du Koung-Khi",
      line2: "De la culture à l'insertion professionnelle.",
    },
    impactStrip: {
      eyebrow: "Impact & engagement",
      stats: [
        { value: "5", label: "projets phares" },
        { value: "17", label: "membres du bureau" },
        { value: "2", label: "statuts d'adhésion" },
      ],
    },
  },
  hero: {
    tagline: "Koung-Khi · Diaspora · Excellence",
    title: "Unir les étudiants polytechniciens",
    titleHighlight: "ressortissants du Koung-Khi",
    subtitle: "Culture, solidarité, projets",
    subtitleHighlight: "et excellence",
    note: "Une communauté fédérée autour de nos racines",
    join: "Devenir membre",
    projects: "Nos projets phares",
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
      { label: "Président", image: "/portraits/portrait-03.jpg" },
      { label: "Secrétaire générale", image: "/portraits/portrait-02.jpg" },
      { label: "Trésorier", image: "/portraits/portrait-04.jpg" },
      { label: "Chef cellule formation", image: "/portraits/portrait-05.jpg" },
      { label: "Chef cellule projet", image: "/portraits/portrait-07.jpg" },
      { label: "Chef cellule communication", image: "/portraits/portrait-06.jpg" },
      { label: "Chef relations extérieures", image: "/portraits/portrait-08.jpg" },
      { label: "Chef cellule logistique", image: "/portraits/portrait-09.jpg" },
      { label: "Directrice Hello World", image: "/portraits/portrait-11.jpg" },
      { label: "Secrétaire général adjoint 1", image: "/portraits/portrait-10.jpg" },
      { label: "Adjoint formation", image: "/portraits/portrait-12.jpg" },
      { label: "Conseillère spéciale", image: "/portraits/portrait-01.jpg" },
    ],
  },
  stats: [
    { value: 2, suffix: "", label: "années d'existence" },
    { value: 11, suffix: "", label: "bureaux exécutifs" },
    { value: 200, suffix: "+", label: "membres" },
    { value: 5, suffix: "+", label: "projets réalisés" },
  ],
  mission: {
    eyebrow: "Ce qui nous anime",
    title: "Notre mission",
    text: "Promouvoir la maîtrise des technologies de l'information parmi les étudiants et préparer les futurs leaders du numérique au Cameroun. Nous créons un environnement d'apprentissage collaboratif où chaque membre développe ses compétences techniques, son esprit d'innovation et son réseau professionnel.",
    history: "Notre histoire",
    values: [
      {
        title: "Apprendre",
        text: "Cultiver une curiosité permanente et partager les connaissances pour une progression collective.",
      },
      {
        title: "Accomplir",
        text: "Transformer les idées en projets concrets à travers le travail d'équipe et la persévérance.",
      },
      {
        title: "Innover",
        text: "Encourager la créativité et l'originalité pour développer des solutions adaptées aux défis locaux.",
      },
    ],
  },
  achievements: {
    eyebrow: "Ce qui nous rend fiers",
    title: "Nos réalisations",
    items: [
      {
        year: "2024",
        title: "Concours de projet de la Journée industrielle",
        text: "Premier prix et second prix lors de la compétition nationale d'innovation.",
      },
      {
        year: "2023",
        title: "Champion national Huawei ICT Competition",
        text: "Premier prix dans la catégorie Network lors de la compétition nationale.",
      },
      {
        year: "2022",
        title: "Lancement de la plateforme eStudent",
        text: "Application de gestion des parcours académiques utilisée par plus de 500 étudiants.",
      },
      {
        year: "2021",
        title: "Premier Hackverse à l'ENSPY",
        text: "Événement ayant réuni plus de 100 participants pendant 24 heures.",
      },
      {
        year: "2020",
        title: "Prix de l'innovation, Forum Afrique Innovation",
        text: "Récompense pour le projet de télémédecine rurale.",
      },
    ],
  },
  flagshipProjects: {
    eyebrow: "Impact & territoire",
    title: "Nos projets phares",
    intro:
      "Des initiatives structurantes pour valoriser le Koung-Khi, soutenir les jeunes et bâtir un patrimoine durable — au Cameroun et dans la diaspora.",
    seeAll: "Voir tous les projets phares",
    items: [
      {
        id: "app-koung-khi",
        title: "Application Koung-Khi",
        description:
          "Plateforme numérique dédiée aux langues, à la culture et à l'histoire du Koung-Khi : contenus, ressources et transmission aux générations futures.",
        tags: ["Culture", "Langues", "Numérique"],
      },
      {
        id: "festival-racines",
        title: "Festival Racines Koung-Khi",
        description:
          "Grand rendez-vous culturel pour célébrer les traditions, les savoir-faire et la fierté de nos villages — en présentiel et en diaspora.",
        tags: ["Événement", "Patrimoine"],
      },
      {
        id: "fondation",
        title: "Fondation E-PORIKK",
        description:
          "Bourses, stages, insertion professionnelle, entrepreneuriat, projet excellence et aide scolaire : un levier concret pour la réussite des jeunes du Koung-Khi.",
        tags: ["Bourses", "Stages", "Entrepreneuriat"],
      },
      {
        id: "institut-metiers",
        title: "Institut des métiers du Koung-Khi",
        description:
          "Structurer et certifier les compétences locales, connecter formation et opportunités économiques sur le territoire.",
        tags: ["Métiers", "Employabilité"],
      },
      {
        id: "voyage-culturel",
        title: "Voyage culturel",
        description:
          "Immersion sur le terrain et liens avec la diaspora : redécouvrir le Koung-Khi, renforcer les racines et créer des ponts entre générations.",
        tags: ["Mobilité", "Diaspora"],
      },
    ],
  },
  executiveBoard: {
    eyebrow: "Gouvernance",
    title: "Le bureau exécutif",
    intro:
      "Profils de démonstration : les noms et portraits sont fictifs et illustratifs.",
    whatsappCta: "Contacter sur WhatsApp",
    defaultWhatsApp: "237600000000",
    whatsappMessage: "Bonjour {name}, je souhaite échanger avec le bureau E-PORIKK au sujet de : ",
    members: [
      {
        name: "Armand Nguema",
        role: "Président",
        bio: "Pilote la vision et la gouvernance de l'association.",
        image: "/portraits/portrait-03.jpg",
      },
      {
        name: "Aline Fongang",
        role: "Secrétaire générale",
        bio: "Coordination des instances et rigueur organisationnelle.",
        image: "/portraits/portrait-02.jpg",
      },
      {
        name: "Loïc Tchoumi",
        role: "Trésorier",
        bio: "Transparence financière et gestion des ressources.",
        image: "/portraits/portrait-04.jpg",
      },
      {
        name: "Yannick Mballa",
        role: "Chef cellule formation",
        bio: "Parcours de montée en compétences et accompagnement des membres.",
        image: "/portraits/portrait-05.jpg",
      },
      {
        name: "Kevin Nlend",
        role: "Chef cellule projet",
        bio: "Déploiement des projets phares et impact sur le terrain.",
        image: "/portraits/portrait-07.jpg",
      },
      {
        name: "Mireille Kamga",
        role: "Chef cellule communication",
        bio: "Image, visibilité et mobilisation autour d'E-PORIKK.",
        image: "/portraits/portrait-06.jpg",
      },
      {
        name: "Nadège Foko",
        role: "Chef relations extérieures",
        bio: "Partenariats institutionnels et lien avec la diaspora.",
        image: "/portraits/portrait-08.jpg",
      },
      {
        name: "Estelle Kotto",
        role: "Chef cellule logistique",
        bio: "Organisation matérielle des événements et activités.",
        image: "/portraits/portrait-09.jpg",
      },
      {
        name: "Cédric Mbarga",
        role: "Secrétaire général adjoint 1",
        bio: "Appui à la coordination et au suivi des décisions.",
        image: "/portraits/portrait-10.jpg",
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
        image: "/portraits/portrait-12.jpg",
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
        name: "Katia Nanga",
        role: "Directrice Hello World",
        bio: "Projets éditoriaux et rayonnement médiatique.",
        image: "/portraits/portrait-11.jpg",
      },
      {
        name: "Sarah Tchinda",
        role: "Conseillère spéciale",
        bio: "Conseil stratégique et appui à la direction.",
        image: "/portraits/portrait-01.jpg",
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
    pageTitle: "Nos projets phares",
    pageIntro:
      "Les grandes orientations d'E-PORIKK pour le Koung-Khi : culture, solidarité, insertion et patrimoine. L'association ne dispense pas de formations ; elle fédère, accompagne et porte des projets collectifs.",
    stats: ["5 axes structurants", "Culture & diaspora", "Impact jeunes"],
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
    text: "Membre actif ou sympathisant : intégrez une communauté engagée pour le Koung-Khi, accédez aux projets phares, aux bourses et aux réseaux d'entraide.",
    join: "Devenir membre",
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
      eyebrow: "En chiffres",
      title: "Une communauté qui grandit",
      stats: [
        { value: "500+", label: "membres & sympathisants" },
        { value: "12+", label: "localités du Koung-Khi représentées" },
        { value: "20+", label: "initiatives & rencontres par an" },
      ],
    },
    achievements: {
      sectionLabel: "Ce qui nous rend fiers",
      title: "Nos réalisations",
      intro: "Des actions concrètes pour la culture, l'insertion professionnelle et la solidarité entre Pipos du Koung-Khi.",
      items: [
        {
          year: "2025",
          title: "Programme mentorat & orientation",
          text: "Mise en relation de nouveaux polytechniciens avec des aînés pour le choix de filières, stages et préparation aux concours.",
        },
        {
          year: "2024",
          title: "Journées culture Koung-Khi",
          text: "Événements sur le campus et en ligne : langues, traditions et témoignages de la diaspora, avec une forte participation étudiante.",
        },
        {
          year: "2024",
          title: "Fonds de solidarité membres",
          text: "Collecte et appui ciblé pour des situations d'urgence académique ou familiale — gouvernance transparente du trésorier.",
        },
        {
          year: "2023",
          title: "Cellules projet & formation",
          text: "Structuration des pôles formation et projet pour lancer des initiatives à impact (numérique, culture, insertion pro).",
        },
        {
          year: "2022",
          title: "Identité visuelle & communication",
          text: "Refonte de la présence digitale d'E-PORIKK : site, réseaux et supports pour fédérer la communauté autour d'un cap commun.",
        },
      ],
    },
    story: {
      sectionLabel: "Notre histoire",
      title: "Des racines solides, une vision audacieuse",
      lead: "E-PORIKK est née de la rencontre entre l'excellence académique et l'amour d'une terre : le Koung-Khi.",
      milestones: [
        {
          title: "Le constat",
          text: "Les étudiants polytechniciens originaires du Koung-Khi étaient présents, brillants, dispersés, mais sans structure pour agir collectivement. Chacun réussissait de son côté, sans cadre pour transformer cette réussite individuelle en force collective.",
        },
        {
          title: "La naissance d'E-PORIKK",
          text: "C'est de ce besoin qu'est née l'idée d'E-PORIKK : rassembler, fédérer et bâtir. Rassembler les étudiants et anciens étudiants autour d'une même identité. Fédérer les énergies pour porter des projets communs. Bâtir une institution capable de servir le Koung-Khi, ses jeunes et sa diaspora.",
        },
        {
          title: "Des bases solides",
          text: "Depuis sa création, E-PORIKK a posé des bases solides : des réunions, des événements, des projets, et surtout une vision claire. L'association s'est donné pour mission de valoriser le patrimoine culturel du Koung-Khi, de soutenir l'insertion professionnelle de ses membres, et de devenir un acteur incontournable du développement local.",
        },
        {
          title: "Notre dynamique",
          text: "Avec sérieux et ambition, nous avançons avec la conviction que le meilleur reste à venir — en mobilisant chaque membre, où qu'il se trouve, autour d'un projet commun.",
        },
      ],
      closing:
        "Aujourd'hui, E-PORIKK poursuit son chemin. Avec sérieux, avec ambition, et avec la conviction que le meilleur reste à venir.",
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
      sectionLabel: "Direction",
      title: "Top Management",
      subtitle: "Profils fictifs et portraits d'illustration pour présenter les responsabilités de l'équipe.",
      linkedinCta: "Profil LinkedIn",
      whatsappCta: "WhatsApp",
      members: [
        {
          shortName: "Armand",
          name: "Armand Nguema",
          role: "Président",
          roleBadge: "PRÉS.",
          image: "/portraits/portrait-03.jpg",
          bio: "Pilote la vision et la gouvernance d'E-PORIKK. Il garantit la cohérence entre nos ambitions pour le Koung-Khi et les actions concrètes du bureau exécutif.",
          credential: "Étudiant polytechnicien · Président E-PORIKK",
          linkedin: "",
        },
        {
          shortName: "Aline",
          name: "Aline Fongang",
          role: "Secrétaire générale",
          roleBadge: "S.G.",
          image: "/portraits/portrait-02.jpg",
          bio: "Assure la coordination des instances, la fluidité des échanges internes et la rigueur documentaire qui soutient le fonctionnement de l'association.",
          credential: "Secrétaire générale · Gouvernance & coordination",
          linkedin: "",
        },
        {
          shortName: "Loïc",
          name: "Loïc Tchoumi",
          role: "Trésorier",
          roleBadge: "TRÉS.",
          image: "/portraits/portrait-04.jpg",
          bio: "Veille à la transparence financière et à l'optimisation des ressources au profit des bourses, des événements et des projets structurants.",
          credential: "Trésorier · Transparence & ressources",
          linkedin: "",
        },
        {
          shortName: "Yannick",
          name: "Yannick Mballa",
          role: "Chef cellule formation",
          roleBadge: "FORM.",
          image: "/portraits/portrait-05.jpg",
          bio: "Conçoit et déploie les parcours de montée en compétences pour accompagner étudiants et jeunes diplômés vers l'excellence.",
          credential: "Cellule formation · Parcours & montée en compétences",
          linkedin: "",
        },
        {
          shortName: "Kevin",
          name: "Kevin Nlend",
          role: "Chef cellule projet",
          roleBadge: "PROJ.",
          image: "/portraits/portrait-07.jpg",
          bio: "Transforme les idées collectives en initiatives à impact, en lien avec les besoins du Koung-Khi et les priorités de l'association.",
          credential: "Cellule projet · Impact & innovation",
          linkedin: "",
        },
        {
          shortName: "Nadège",
          name: "Nadège Foko",
          role: "Chef relations extérieures",
          roleBadge: "R.EXT.",
          image: "/portraits/portrait-08.jpg",
          bio: "Développe les partenariats institutionnels et mobilise les réseaux, y compris la diaspora, autour des objectifs d'E-PORIKK.",
          credential: "Relations extérieures · Partenariats & diaspora",
          linkedin: "",
        },
      ],
    },
  },
  goodies: {
    title: "Les goodies du club",
    intro:
      "Le t-shirt qu'on porte aux hackathons, le mug des nuits de code, les stickers qui finissent sur tous les laptops de l'école. Fabriqués par le club, pour le club — et ce qu'ils rapportent finance les activités.",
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
      "Unite polytechnic excellence in service of Koung-Khi — from culture to professional integration.",
    missionVisionBanner: {
      line1: "Unite polytechnic excellence",
      line1Highlight: "in service of Koung-Khi",
      line2: "From culture to professional integration.",
    },
    impactStrip: {
      eyebrow: "Impact & engagement",
      stats: [
        { value: "5", label: "flagship projects" },
        { value: "17", label: "board members" },
        { value: "2", label: "membership types" },
      ],
    },
  },
  hero: {
    tagline: "Koung-Khi · Diaspora · Excellence",
    title: "Learn computer science",
    titleHighlight: "by building it",
    subtitle: "Train, create and grow",
    subtitleHighlight: "together",
    note: "200+ members and alumni since 2012",
    join: "Join us",
    projects: "See our projects",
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
        "Hello World Director",
        "Deputy General Secretary",
        "Deputy training",
        "Special advisor",
      ][i],
    })),
  },
  stats: [
    { value: 2, suffix: "", label: "years of existence" },
    { value: 11, suffix: "", label: "executive boards" },
    { value: 200, suffix: "+", label: "members" },
    { value: 5, suffix: "+", label: "projects delivered" },
  ],
  mission: {
    eyebrow: "What drives us",
    title: "Our mission",
    text: "Promote mastery of information technologies among students and prepare Cameroon's future digital leaders. We create a collaborative learning environment where every member develops technical skills, innovation, and a professional network.",
    history: "Our story",
    values: [
      {
        title: "Learn",
        text: "Cultivate permanent curiosity and share knowledge for collective progress.",
      },
      {
        title: "Achieve",
        text: "Turn ideas into concrete projects through teamwork and perseverance.",
      },
      {
        title: "Innovate",
        text: "Encourage creativity to build solutions adapted to local challenges.",
      },
    ],
  },
  achievements: {
    eyebrow: "What we're proud of",
    title: "Our achievements",
    items: fr.achievements.items.map((item, i) => ({
      ...item,
      title: [
        "Industrial Day project competition",
        "National Huawei ICT Competition champion",
        "eStudent platform launch",
        "First Hackverse at ENSPY",
        "Africa Innovation Forum prize",
      ][i],
      text: [
        "First and second prize at the national innovation competition.",
        "First prize in the Network category at the national competition.",
        "Academic pathway management app used by 500+ students.",
        "Event gathering 100+ participants over 24 hours.",
        "Award for the rural telemedicine project.",
      ][i],
    })),
  },
  flagshipProjects: {
    ...fr.flagshipProjects,
    title: "Our flagship projects",
    intro:
      "Structural initiatives to promote Koung-Khi, support youth and build lasting heritage — in Cameroon and across the diaspora.",
    seeAll: "See all flagship projects",
    items: [
      {
        id: "app-koung-khi",
        title: "Koung-Khi App",
        description: "Digital platform for languages, culture and history of Koung-Khi.",
        tags: ["Culture", "Languages", "Digital"],
      },
      {
        id: "festival-racines",
        title: "Racines Koung-Khi Festival",
        description: "A major cultural gathering for traditions, know-how and village pride.",
        tags: ["Event", "Heritage"],
      },
      {
        id: "fondation",
        title: "E-PORIKK Foundation",
        description: "Scholarships, internships, careers, entrepreneurship, excellence and school support.",
        tags: ["Scholarships", "Internships", "Entrepreneurship"],
      },
      {
        id: "institut-metiers",
        title: "Koung-Khi Trades Institute",
        description: "Skills, certification and local economic opportunities.",
        tags: ["Trades", "Employability"],
      },
      {
        id: "voyage-culturel",
        title: "Cultural journey",
        description: "Immersion and diaspora bridges across generations.",
        tags: ["Mobility", "Diaspora"],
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
    pageTitle: "Our flagship projects",
    pageIntro:
      "E-PORIKK's major directions for Koung-Khi. We are an association — we do not run training courses; we unite, support and deliver collective projects.",
    stats: ["5 strategic pillars", "Culture & diaspora", "Youth impact"],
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
      eyebrow: "By the numbers",
      title: "A growing community",
      stats: [
        { value: "500+", label: "members & supporters" },
        { value: "12+", label: "Koung-Khi communities represented" },
        { value: "20+", label: "initiatives & gatherings per year" },
      ],
    },
    achievements: {
      sectionLabel: "What we're proud of",
      title: "Our achievements",
      intro: "Concrete action for culture, careers and solidarity among Koung-Khi polytechnic students.",
      items: [
        {
          year: "2025",
          title: "Mentoring & guidance program",
          text: "Pairing new students with senior members for tracks, internships and exam preparation.",
        },
        {
          year: "2024",
          title: "Koung-Khi cultural days",
          text: "On-campus and online events — languages, traditions and diaspora stories with strong student turnout.",
        },
        {
          year: "2024",
          title: "Member solidarity fund",
          text: "Targeted support for academic or family emergencies — transparent treasury governance.",
        },
        {
          year: "2023",
          title: "Project & training cells",
          text: "Structured training and project hubs to launch high-impact initiatives.",
        },
        {
          year: "2022",
          title: "Brand & communications",
          text: "Digital presence refresh — website, social channels and materials to unite the community.",
        },
      ],
    },
    story: {
      sectionLabel: "Our story",
      title: "Strong roots, a bold vision",
      lead: "E-PORIKK was born from the meeting of academic excellence and love for a homeland: Koung-Khi.",
      milestones: [
        {
          title: "The observation",
          text: "Polytechnic students from Koung-Khi were present, brilliant and scattered, with no structure to act together. Individual success rarely became collective strength.",
        },
        {
          title: "The birth of E-PORIKK",
          text: "From that need came E-PORIKK: gather, unite and build — students and alumni around one identity, shared energy for common projects, and an institution serving Koung-Khi, its youth and its diaspora.",
        },
        {
          title: "Solid foundations",
          text: "Since day one, E-PORIKK has laid solid foundations: meetings, events, projects and a clear vision — cultural heritage, professional integration and local development.",
        },
        {
          title: "Our momentum",
          text: "With seriousness and ambition, we move forward convinced that the best is yet to come, mobilizing every member wherever they are.",
        },
      ],
      closing:
        "Today, E-PORIKK keeps moving forward — with seriousness, ambition, and the conviction that the best is yet to come.",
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
      sectionLabel: "Leadership",
      title: "Top Management",
      subtitle: "Fictional profiles and illustrative portraits introducing the team's responsibilities.",
      linkedinCta: "LinkedIn profile",
      whatsappCta: "WhatsApp",
      members: fr.about.leadership.members.map((m, i) => ({
        ...m,
        role: ["President", "General Secretary", "Treasurer", "Head of training", "Head of projects", "Head of external relations"][i],
        bio: [
          "Leads E-PORIKK's vision and governance, aligning ambition for Koung-Khi with the executive board's actions.",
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
