import type { LocalizedText } from '../i18n/LanguageContext';

export interface WorkExperience {
  id: string;
  company: string;
  location: LocalizedText;
  role: LocalizedText;
  contractType: LocalizedText;
  period: string;
  context?: LocalizedText;
  highlights: LocalizedText[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  location: LocalizedText;
  degree: LocalizedText;
  period: string;
  details?: LocalizedText;
}

export interface AcademicProject {
  id: string;
  title: string;
  institution: string;
  period: string;
  highlights: LocalizedText[];
  stack: string[];
}

export const WORK_EXPERIENCES: WorkExperience[] = [
  {
    id: 'sopra-steria',
    company: 'Sopra Steria',
    location: { fr: 'Saint-Herblain (Nantes), France', en: 'Saint-Herblain (Nantes), France' },
    role: {
      fr: 'Développeur Full-Stack Java / Angular',
      en: 'Full-Stack Java / Angular Developer',
    },
    contractType: {
      fr: "Stage de fin d'études · 6 mois",
      en: 'Final-year internship · 6 months',
    },
    period: '02/2025 – 07/2025',
    context: {
      fr: 'Client France Travail (Secteur Public) — Équipe Agile Scrum (~15 personnes · sprints de 3 semaines)',
      en: 'Client France Travail (Public Sector) — Agile Scrum Team (~15 people · 3-week sprints)',
    },
    highlights: [
      {
        fr: "Refonte du système historique Contrix (aides à l'emploi POEI, POEC, AFPR, Emplois Francs) en architecture hexagonale : modélisation de la base paiement DA214 (8 tables Oracle via Oracle Data Modeler), entités JPA/JPQL, convertisseurs MapStruct et API REST Java 17 / Quarkus.",
        en: 'Modernized the legacy Contrix system (POEI, POEC, AFPR, Emplois Francs employment grants) in Hexagonal Architecture: modeled the 8-table DA214 Oracle payment schema (Oracle Data Modeler), JPA/JPQL entities, MapStruct mappers, and Java 17 / Quarkus REST APIs.',
      },
      {
        fr: "Création complète du composant PN436 (IHM Angular + BFF Java/Quarkus) et développement du volet Coordonnées bancaires / IBAN (interrogation du référentiel AndromAides, affichage conditionnel actif/inactif).",
        en: 'Bootstrapped the PN436 component end to end (Angular UI + Java/Quarkus BFF) and built the IBAN / bank details workflow (AndromAides registry integration, conditional active/inactive UI states).',
      },
      {
        fr: 'Couverture par tests unitaires (Java/Angular) et tests d’intégration composant (Cypress / Gherkin), intégration CI/CD via GitLab CI, Concourse, SonarQube, documentation Swagger et Confluence.',
        en: 'Delivered unit tests (Java/Angular) and component integration tests (Cypress / Gherkin), CI/CD pipelines via GitLab CI, Concourse, and SonarQube, plus Swagger and Confluence documentation.',
      },
    ],
    stack: [
      'Java 17',
      'Quarkus',
      'Angular',
      'TypeScript',
      'Oracle Database',
      'JPA / MapStruct',
      'Hexagonal Architecture',
      'Cypress (Gherkin)',
      'GitLab CI / Concourse',
      'SonarQube',
      'Swagger',
    ],
  },
  {
    id: 'engie-vianeo',
    company: 'ENGIE Vianeo',
    location: {
      fr: 'La Défense (Paris) / Nantes — Hybride',
      en: 'La Défense (Paris) / Nantes — Hybrid',
    },
    role: {
      fr: 'Stagiaire Data Engineer / Développeur Python',
      en: 'Data Engineer / Python Developer Intern',
    },
    contractType: {
      fr: 'Stage ingénieur · 3 mois',
      en: 'Engineering internship · 3 months',
    },
    period: '05/2024 – 08/2024',
    context: {
      fr: 'DSI ENGIE Vianeo (opérateur de bornes VE) — Équipe IT/Data (~28 personnes · Agile Scrum / SAFe)',
      en: 'ENGIE Vianeo IT/DSI (EV Charging Operator) — IT/Data Team (~28 people · Agile Scrum / SAFe)',
    },
    highlights: [
      {
        fr: 'Prototypage initial sous Databricks puis arbitrage coût (FinOps) vers une architecture serverless Python sur AWS (Lambda, S3, EventBridge, Secrets Manager) : pipeline quotidien SiteTracker (Salesforce/SOQL) → Command Data Hub avec conversion JSON → Avro sur S3.',
        en: 'Initial prototyping on Databricks followed by a FinOps cost trade-off to AWS serverless Python (Lambda, S3, EventBridge, Secrets Manager): daily SiteTracker (Salesforce/SOQL) → Command Data Hub pipeline converting JSON to Avro on S3.',
      },
      {
        fr: 'Automatisation réglementaire vers la plateforme gouvernementale Qualicharge (programme TIRUERT) : 2 fonctions AWS Lambda Python pour transmettre Locations/Sessions (quotidien) et statuts des points de recharge (toutes les 6 minutes).',
        en: 'Automated regulatory reporting to the French government Qualicharge API (TIRUERT program): two Python AWS Lambdas dispatching Locations/Sessions daily and charge-point statuses every 6 minutes.',
      },
      {
        fr: 'Contrôle et fiabilisation multi-sources (GFX, ChargeTrip, SiteTracker, Google APIs) : détection et segmentation d’anomalies (Segments 0/1/2), export Parquet sur S3, requêtage Amazon Athena et tableaux de bord Power BI.',
        en: 'Built multi-source data quality reconciliation (GFX, ChargeTrip, SiteTracker, Google APIs): anomaly segmentation (Segments 0/1/2), Parquet output on S3, Amazon Athena querying, and Power BI dashboards.',
      },
    ],
    stack: [
      'Python',
      'AWS Lambda',
      'AWS S3',
      'EventBridge',
      'Secrets Manager',
      'Amazon Athena',
      'Databricks (prototypage)',
      'Salesforce SOQL',
      'Parquet / Avro',
      'Power BI',
      'Scrum / SAFe',
    ],
  },
  {
    id: 'albearson',
    company: 'Albearson',
    location: { fr: 'Sucé-sur-Erdre (Nantes), France', en: 'Sucé-sur-Erdre (Nantes), France' },
    role: {
      fr: 'Développeur Web PHP Full-Stack',
      en: 'PHP Full-Stack Web Developer',
    },
    contractType: {
      fr: 'Stage · 2 mois',
      en: 'Internship · 2 months',
    },
    period: '06/2023 – 07/2023',
    context: {
      fr: 'Projet produit interne en autonomie (PME conseil & tech · suivi direct par le fondateur)',
      en: 'Autonomous internal product prototype (Tech consulting SME · direct founder mentoring)',
    },
    highlights: [
      {
        fr: "Conception et développement from scratch d'un prototype de site vitrine administrable en PHP natif (architecture MVC, routeur personnalisé, requêtes préparées MySQL anti-injection SQL) et maquettage Balsamiq.",
        en: 'Designed and built from scratch a manageable showcase website prototype in native PHP (MVC architecture, custom router, prepared MySQL queries preventing SQL injection) with Balsamiq wireframes.',
      },
      {
        fr: "Réalisation d'un back-office modulaire (Bootstrap 4, JS/AJAX, DataTables, Summernote) comprenant 6 modules de contenu CRUD, gestion des rôles (Admin / Webmaster), paramétrage global et gestion SEO/meta.",
        en: 'Delivered a modular administration back-office (Bootstrap 4, JS/AJAX, DataTables, Summernote) featuring 6 CRUD content modules, Admin/Webmaster RBAC, global settings, and SEO/meta controls.',
      },
      {
        fr: 'Intégration sur deux fronts publics (mono-page et multi-page), intégration Google Analytics et déploiement sur serveur web.',
        en: 'Integrated modules across two public front-ends (single-page and multi-page), added Google Analytics tracking, and deployed to a web server.',
      },
    ],
    stack: [
      'PHP',
      'MVC',
      'MySQL',
      'JavaScript / AJAX',
      'Bootstrap 4',
      'DataTables',
      'Balsamiq',
      'SEO',
    ],
  },
  {
    id: 'engie-digital',
    company: 'ENGIE Digital',
    location: { fr: 'Paris, France', en: 'Paris, France' },
    role: {
      fr: 'Développeur Full-Stack Java / Angular',
      en: 'Full-Stack Java / Angular Developer',
    },
    contractType: {
      fr: 'Stage DUT · 3 mois',
      en: 'Undergraduate internship · 3 months',
    },
    period: '05/2022 – 07/2022',
    context: {
      fr: "Hyperviseur urbain Livin' (collectivités) — Équipe Projet (~10 pers.) & transverse Data (~11 pers.) · Scrum / SAFe",
      en: "Livin' urban hypervisor (municipalities) — Project Team (~10 people) & cross-functional Data Team (~11 people) · Scrum / SAFe",
    },
    highlights: [
      {
        fr: "Développement front-end Angular / TypeScript (pattern Feature Service) et back-end Java / Spring Boot en Clean & Hexagonal Architecture sur l'hyperviseur urbain Livin' (Angers Loire Métropole, La Baule, Livorno).",
        en: "Built Angular / TypeScript front-end features (Feature Service pattern) and Java / Spring Boot back-end services in Clean & Hexagonal Architecture for the Livin' urban hypervisor (Angers Loire Métropole, La Baule, Livorno).",
      },
      {
        fr: "Implémentation de bout en bout de la fonctionnalité Notifications (composants Angular, permissions back-end, base PostgreSQL) et sécurisation d'API REST via SecuredQuery et génération de jetons utilisateur.",
        en: 'Implemented the Notifications feature end to end (Angular components, back-end permissions, PostgreSQL database) and secured REST APIs using SecuredQuery and user token generation.',
      },
      {
        fr: "Immersion Agile Scrum / SAFe (PI Planning, sprints de 2 semaines, Jira) et participation bi-mensuelle aux sessions Data Practice de l'équipe Data (Data Engineers & Data Scientists).",
        en: 'Worked in Agile Scrum / SAFe (PI Planning, 2-week sprints, Jira) and joined bi-weekly Data Practice sessions with the cross-functional Data Engineering & Data Science team.',
      },
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Angular',
      'TypeScript',
      'PostgreSQL',
      'Clean / Hexagonal Arch',
      'SecuredQuery',
      'Scrum / SAFe',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'polytech-nantes',
    institution: 'Polytech Nantes',
    location: { fr: 'Nantes, France', en: 'Nantes, France' },
    degree: {
      fr: "Ingénieur Informatique (Diplôme d'ingénieur CTI · BAC+5)",
      en: 'M.Eng. in Computer Science (CTI-accredited French Engineering Degree)',
    },
    period: '09/2022 – 07/2025',
  },
  {
    id: 'umea-university',
    institution: 'Umeå University',
    location: { fr: 'Umeå, Suède', en: 'Umeå, Sweden' },
    degree: {
      fr: 'Semestre Erasmus en anglais — IA & Algorithmes',
      en: 'Erasmus Exchange Semester (English) — AI & Algorithms',
    },
    period: '08/2024 – 01/2025',
    details: {
      fr: 'Efficient Algorithms · Natural Language Processing · Human-AI Interaction · Algorithms and Systems for Autonomous Vehicles.',
      en: 'Efficient Algorithms · Natural Language Processing · Human-AI Interaction · Algorithms and Systems for Autonomous Vehicles.',
    },
  },
  {
    id: 'iut-nantes',
    institution: 'IUT de Nantes',
    location: { fr: 'Nantes, France', en: 'Nantes, France' },
    degree: {
      fr: 'DUT Informatique',
      en: 'Two-Year University Diploma in Computer Science (DUT)',
    },
    period: '09/2020 – 07/2022',
  },
  {
    id: 'lycee-monge',
    institution: 'Lycée Monge La Chauvinière',
    location: { fr: 'Nantes, France', en: 'Nantes, France' },
    degree: {
      fr: 'Baccalauréat Scientifique — SI & ISN (Mention Bien)',
      en: 'French Scientific Baccalaureate — Engineering & CS (Honors)',
    },
    period: '09/2017 – 07/2020',
  },
];

export const ACADEMIC_PROJECTS: AcademicProject[] = [
  {
    id: 'umea-nlp',
    title: 'Natural Language Processing',
    institution: 'Umeå University',
    period: '08/2024 – 01/2025',
    highlights: [
      {
        fr: 'Classification automatique de textes par thème et détection de fausses informations (TF-IDF, GloVe, DistilBERT).',
        en: 'Automated topic classification and fake-news detection comparing TF-IDF, GloVe, and DistilBERT representations.',
      },
      {
        fr: 'Analyse de sentiment avec Flan-T5 et comparaison systématique de stratégies de prompt engineering.',
        en: 'Sentiment analysis with Flan-T5 using systematic prompt engineering evaluation.',
      },
    ],
    stack: [
      'Python',
      'PyTorch',
      'Hugging Face Transformers',
      'TensorFlow / Keras',
      'Scikit-learn',
      'Gensim',
      'NLTK',
    ],
  },
  {
    id: 'umea-av',
    title: 'Algorithms and Systems for Autonomous Vehicles',
    institution: 'Umeå University',
    period: '08/2024 – 01/2025',
    highlights: [
      {
        fr: "Détection d'objets dans des images et nuages de points 3D via CNN et ResNet.",
        en: 'Object detection on 2D images and 3D point clouds using CNN and ResNet architectures.',
      },
      {
        fr: 'Modèle Transformer pour la prédiction de trajectoires de véhicules et agent Deep Q-Network (DQN) en simulation de conduite.',
        en: 'Transformer model for vehicle trajectory prediction and Deep Q-Network (DQN) RL agent in driving simulation.',
      },
    ],
    stack: [
      'Python',
      'TensorFlow',
      'Keras / KerasHub',
      'Gymnasium',
      'Stable-Baselines3',
      'NumPy',
      'Pandas',
    ],
  },
];
