export const fr = {
  meta: {
    title: 'Benjamin PEQUIN | Ingénieur Junior · Data, Full-Stack & IA',
    description:
      'Portfolio de Benjamin PEQUIN, ingénieur informatique junior (Polytech Nantes · Umeå) : Data Engineering, Full-Stack Java/Angular, Python/AWS & IA.',
  },
  nav: {
    approach: 'Méthode',
    experience: 'Parcours',
    projects: 'Projets',
    skills: 'Compétences',
    contact: 'Contact',
    cvPdf: 'CV PDF',
    skipToContent: 'Aller au contenu principal',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
  },
  hero: {
    eyebrow:
      'Ingénieur informatique junior · Disponible immédiatement (Grand Ouest, Île-de-France & télétravail France)',
    sectionCounter: 'Polytech Nantes · Umeå University',
    titleLine1: 'Ingénierie Data,',
    titleLine2: 'Full-Stack &',
    titleLine3: 'IA appliquée.',
    subtitle:
      "Diplômé ingénieur informatique de Polytech Nantes (parcours DUT -> Ingénieur, semestre Erasmus IA en anglais à l'Université d'Umeå, Suède), avec 14 mois en entreprise (4 stages) : Full-Stack Java/Angular chez Sopra Steria et ENGIE Digital, Python/AWS/Data chez ENGIE Vianeo et PHP/MySQL chez Albearson. Je recherche un premier poste (CDI ou CDD) en Data Engineering, développement Full-Stack / Python ou IA appliquée : Grand Ouest (Nantes, Vannes, Rennes, Angers), Île-de-France & télétravail France.",
    ctaExperience: 'Voir le parcours',
    ctaProjects: 'Explorer les projets',
    ctaCv: 'Télécharger le CV',
    proofs: {
      experienceTitle: '14 mois en entreprise',
      experienceDetail: '04 stages (dont PFE 6 mois)',
      degreeTitle: 'Ingénieur CTI (Bac+5)',
      degreeDetail: 'Polytech Nantes · Erasmus IA Suède',
      stackTitle: 'Socle Prod & Qualité',
      stackDetail: 'Full-Stack, Data AWS, CI/CD & Tests',
      availabilityTitle: 'CDI · CDD',
      availabilityDetail: 'Disponible immédiatement',
    },
  },
  approach: {
    index: '01',
    eyebrow: 'Positionnement',
    title: 'Parcours & Méthode',
    col1Title: 'Mon fil conducteur',
    col1Paragraph1:
      "Formé par la pratique (DUT Informatique à l'IUT de Nantes, diplôme d'ingénieur Polytech Nantes, puis semestre IA en anglais à Umeå University), j'ai cumulé 14 mois de stages en entreprise. Passer d'un projet en autonomie en PME (Albearson) aux équipes Agile Scrum/SAFe de Sopra Steria, ENGIE Vianeo et ENGIE Digital m'a ancré dans la culture production : compréhension métier, code maintenable, sécurité des accès et arbitrage des coûts FinOps.",
    col1Paragraph2:
      "Ce qui me motive au quotidien : fiabiliser une architecture, réduire une latence ou un coût Cloud, et livrer en équipe des systèmes vérifiables.",
    milestones: [
      { label: 'DUT Informatique', meta: 'IUT de Nantes · 2020-2022' },
      { label: 'Polytech Nantes (CTI)', meta: 'Ingénieur Bac+5 · 2022-2025' },
      { label: 'Erasmus IA · Umeå', meta: 'Anglais · NLP & AV · TOEIC 845' },
      { label: '14 mois · 04 stages', meta: 'PME autonome & Agile Scrum/SAFe' },
    ],
    col2Title: 'Double approche IA : Concevoir & Cadrer',
    col2Subtitle:
      "Une IA générative non cadrée produit de la dette technique, des biais statistiques et des failles de sécurité. J'interviens sur les deux versants.",
    pillars: [
      {
        code: '01',
        title: 'Concevoir & intégrer',
        description:
          'Modèles ML/NLP (PyTorch, Transformers, LightGBM) et architectures IA (LangGraph, RAG hybride, cache sémantique).',
      },
      {
        code: '02',
        title: 'Cadrer avant de générer',
        description:
          'Specs, architecture hexagonale, ADR et bonnes pratiques sécurité définis en amont.',
      },
      {
        code: '03',
        title: 'Challenger les sorties',
        description:
          'Revue critique ligne à ligne, refus du code boîte noire et chasse aux métriques flatteuses.',
      },
      {
        code: '04',
        title: 'Vérifier & maîtriser les coûts',
        description:
          'Typage strict, tests automatisés, contrats de données, benchmarks Docker réels et FinOps.',
      },
    ],
  },
  experience: {
    index: '02',
    eyebrow: 'Parcours vérifié',
    title: 'Expériences & Formation',
    subtitle:
      "Quatre stages réalisés en entreprise en environnement Agile Scrum/SAFe, complétés par un diplôme d'ingénieur CTI et un semestre spécialisé en IA en anglais.",
    workHeading: 'Expériences professionnelles (stages)',
    educationHeading: 'Formation académique',
    academicProjectsHeading: 'Projets académiques · Umeå University',
  },
  projects: {
    index: '03',
    eyebrow: 'Projets personnels',
    title: 'Études de cas Data, Full-Stack & IA',
    subtitle:
      "Deux prototypes techniques complets menés en mode ingénierie augmentée par l'IA : cadrage, architecture, contraintes qualité/sécurité et audit critique des agents de code, exécutés localement sous Docker et documentés avec leurs limites (non déployés en production).",
    aiAuditLabel: "Audit critique : où j'ai challengé l'IA",
    ciValidationLabel: 'Validation statique CI & IaC',
    viewCaseStudy: "Lire l'étude de cas",
    viewGithub: 'GitHub',
    moreReposHint: 'Code source complet et historique CI disponibles sur',
    nextProject: 'Autre projet',
    backToProjects: 'Retour aux projets',
    metricsBadge: 'Exécution locale Docker & CI · contexte détaillé ci-dessous',
    sections: {
      metrics: 'Indicateurs mesurés',
      gallery: 'Captures en exécution locale',
      problem: 'Problème & Enjeux',
      methodology: 'Mon rôle & méthodologie',
      architecture: 'Architecture',
      decisions: "Décisions d'ingénierie",
      limitations: 'Limites connues & validation',
      stack: 'Stack technique',
    },
  },
  skills: {
    index: '04',
    eyebrow: 'Compétences & Niveau de pratique',
    title: 'Matrice technique',
    subtitle:
      'Distinction explicite entre le socle pratiqué en entreprise et en formation, et les stacks mises en œuvre sur projets personnels (architecture, Docker & CI).',
    allFilter: 'Tous',
    proofLabel: 'Appliqué sur',
    tiers: {
      core: {
        badge: 'Entreprise & Formation',
        title: 'Socle pratiqué en entreprise & formation',
        description:
          'Technologies utilisées concrètement en stage (Sopra Steria, ENGIE Vianeo, ENGIE Digital, Albearson) ou en cursus ingénieur / Erasmus IA.',
      },
      project: {
        badge: 'Projets personnels (Docker & CI)',
        title: 'Mis en œuvre sur projets personnels (architecture, Docker & CI)',
        description:
          'Prototypes documentés exécutés localement sous Docker et validés en CI, hors production entreprise.',
      },
    },
  },
  contact: {
    index: '05',
    eyebrow: 'Contact & Disponibilité',
    title: 'Disponible immédiatement',
    subtitle:
      'Ouvert aux opportunités CDI ou CDD en Data Engineering, Développement Full-Stack (Java/Angular, Python) ou IA Appliquée. Mobilité : Grand Ouest (Nantes, Vannes, Rennes, Angers), Île-de-France & télétravail France.',
    copyEmail: "Copier l'email",
    emailCopied: 'Email copié',
    sendEmail: 'Envoyer un email',
    downloadCv: 'Télécharger le CV (PDF)',
    location:
      'La Chapelle-sur-Erdre · Grand Ouest (Nantes, Vannes, Rennes, Angers), Île-de-France & télétravail France',
    contracts: 'CDI · CDD',
    footerRights:
      'Benjamin PEQUIN | Ingénieur Informatique Junior · Grand Ouest, Île-de-France & télétravail France.',
  },
  notFound: {
    code: '404',
    title: 'Page introuvable',
    description:
      "La ressource demandée n'existe pas ou a été déplacée.",
    backHome: "Retour à l'accueil",
  },
} as const;

type DeepStringify<T> = {
  [K in keyof T]: T[K] extends string
    ? string
    : T[K] extends readonly (infer U)[]
      ? readonly DeepStringify<U>[]
      : DeepStringify<T[K]>;
};

export type Translations = DeepStringify<typeof fr>;
