export const fr = {
  meta: {
    title: 'Benjamin PEQUIN — Ingénieur Informatique Junior · Data, Full-Stack & IA',
    description:
      'Portfolio de Benjamin PEQUIN — Ingénieur informatique junior diplômé de Polytech Nantes (Erasmus IA à Umeå) : Data Engineering, Full-Stack (Java/Angular, Python) & IA appliquée.',
  },
  nav: {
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
      'INGÉNIEUR INFORMATIQUE JUNIOR · DATA, FULL-STACK & IA — DISPONIBLE IMMÉDIATEMENT (NANTES · PARIS · MOBILITÉ FRANCE)',
    sectionCounter: '01 / 05 — POLYTECH NANTES · UMEÅ UNIVERSITY',
    titleLine1: 'Ingénierie Data,',
    titleLine2: 'Full-Stack &',
    titleLine3: 'IA appliquée.',
    subtitle:
      "Diplômé ingénieur informatique de Polytech Nantes (semestre Erasmus IA à l'Université d'Umeå, Suède), avec 4 stages en entreprise : Full-Stack Java/Angular chez Sopra Steria et ENGIE Digital, Python/AWS/Data chez ENGIE Vianeo et PHP MVC chez Albearson. Je recherche un premier poste (CDI, CDD ou freelance) en Data Engineering, développement Full-Stack / Python ou IA appliquée — Nantes, Paris ou ailleurs en France.",
    ctaExperience: 'Voir le parcours',
    ctaProjects: 'Explorer les projets',
    ctaCv: 'Télécharger le CV (1 page)',
    proofs: {
      degreeLabel: 'Diplôme CTI (Bac+5)',
      degreeValue: 'Polytech Nantes',
      experienceLabel: 'Expériences en entreprise',
      experienceValue: '04 stages',
      toeicLabel: 'Erasmus Suède · Anglais',
      toeicValue: 'TOEIC 845',
      availabilityLabel: 'CDI · CDD · Freelance',
      availabilityValue: 'Immédiate',
    },
  },
  experience: {
    index: '02',
    eyebrow: 'Parcours vérifié',
    title: 'Expériences & Formation',
    subtitle:
      "Quatre stages réalisés en entreprise en environnement Agile Scrum/SAFe, complétés par un diplôme d'ingénieur CTI et un semestre spécialisé en IA en anglais.",
    workHeading: 'Expériences professionnelles (stages)',
    educationHeading: 'Formation académique',
    academicProjectsHeading: 'Projets académiques — Umeå University',
  },
  projects: {
    index: '03',
    eyebrow: 'Projets personnels',
    title: 'Études de cas Data, Full-Stack & IA',
    subtitle:
      "Deux projets personnels exploratoires prolongeant mes stages (télémétrie VE / architecture hexagonale), développés avec assistance d'agents IA puis exécutés sur Docker, mesurés et documentés avec leurs limites.",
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
      'Distinction explicite entre le socle pratiqué en entreprise et en formation, et les technologies explorées sur projets personnels assistés par IA.',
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
        badge: 'Projets personnels (IA)',
        title: 'Exploré sur projets personnels (assistés par IA)',
        description:
          "Stacks mises en œuvre sur PulseLake MLOps et AgentFlow Studio, exécutées localement sous Docker et en cours d'approfondissement continu.",
      },
    },
  },
  contact: {
    index: '05',
    eyebrow: 'Contact & Disponibilité',
    title: 'Disponible immédiatement',
    subtitle:
      'Ouvert aux opportunités CDI, CDD ou missions freelance en Data Engineering, Développement Full-Stack (Java/Angular, Python) ou IA Appliquée — Nantes, Paris et mobilité France.',
    copyEmail: "Copier l'email",
    emailCopied: 'Email copié',
    sendEmail: 'Envoyer un email',
    downloadCv: 'Télécharger le CV (PDF)',
    location: 'La Chapelle-sur-Erdre (Nantes) · Mobilité Nantes, Paris & France',
    contracts: 'CDI · CDD · Freelance',
    footerRights: 'Benjamin PEQUIN — Ingénieur Informatique Junior · Nantes · Paris · Mobilité France.',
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
