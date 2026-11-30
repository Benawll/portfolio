import type { LocalizedText } from '../i18n/LanguageContext';

export type SkillCategoryId =
  | 'data-cloud'
  | 'full-stack'
  | 'ai-mlops'
  | 'quality-devops';

export type SkillTier = 'core' | 'project';

export interface SkillCategory {
  id: SkillCategoryId;
  label: LocalizedText;
}

export interface SkillItem {
  name: string;
  category: SkillCategoryId;
  tier: SkillTier;
  proofs: string[];
  note?: LocalizedText;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'data-cloud',
    label: { fr: 'Data & Cloud', en: 'Data & Cloud' },
  },
  {
    id: 'full-stack',
    label: { fr: 'Full-Stack & Backend', en: 'Full-Stack & Backend' },
  },
  {
    id: 'ai-mlops',
    label: { fr: 'IA & ML', en: 'AI & ML' },
  },
  {
    id: 'quality-devops',
    label: { fr: 'Qualité & DevOps', en: 'Quality & DevOps' },
  },
];

export const SKILLS: SkillItem[] = [
  // =========================================================================
  // TIER 1 — SOCLE PRATIQUÉ EN ENTREPRISE & FORMATION
  // =========================================================================
  {
    name: 'Python (ETL, traitement de données, Pandas, NumPy)',
    category: 'data-cloud',
    tier: 'core',
    proofs: ['ENGIE Vianeo', 'Umeå University', 'PulseLake', 'AgentFlow'],
  },
  {
    name: 'AWS (Lambda, S3, EventBridge, Athena, Secrets Manager)',
    category: 'data-cloud',
    tier: 'core',
    proofs: ['ENGIE Vianeo'],
  },
  {
    name: 'Databricks (prototypage), Parquet / Avro & Power BI',
    category: 'data-cloud',
    tier: 'core',
    proofs: ['ENGIE Vianeo'],
  },
  {
    name: 'SQL / SOQL, Oracle, PostgreSQL & MySQL',
    category: 'data-cloud',
    tier: 'core',
    proofs: ['Sopra Steria', 'ENGIE Vianeo', 'ENGIE Digital', 'Albearson'],
  },
  {
    name: 'Java 17 (Quarkus, Spring Boot), JPA / JPQL & MapStruct',
    category: 'full-stack',
    tier: 'core',
    proofs: ['Sopra Steria', 'ENGIE Digital'],
  },
  {
    name: 'Angular & TypeScript',
    category: 'full-stack',
    tier: 'core',
    proofs: ['Sopra Steria', 'ENGIE Digital'],
  },
  {
    name: 'Architecture Hexagonale, Clean Arch & API REST / Swagger',
    category: 'full-stack',
    tier: 'core',
    proofs: ['Sopra Steria', 'ENGIE Digital', 'AgentFlow Studio'],
  },
  {
    name: 'PHP (MVC), JavaScript / AJAX & Bootstrap',
    category: 'full-stack',
    tier: 'core',
    proofs: ['Albearson'],
  },
  {
    name: 'PyTorch, Hugging Face (DistilBERT, Flan-T5) & Scikit-learn',
    category: 'ai-mlops',
    tier: 'core',
    proofs: ['Umeå University (NLP)'],
  },
  {
    name: 'TensorFlow / Keras, CNN, ResNet, Transformers & DQN',
    category: 'ai-mlops',
    tier: 'core',
    proofs: ['Umeå University (AV & NLP)'],
  },
  {
    name: 'Cypress (Gherkin), JUnit, GitLab CI, Concourse & SonarQube',
    category: 'quality-devops',
    tier: 'core',
    proofs: ['Sopra Steria'],
  },

  // =========================================================================
  // TIER 2 — EXPLORÉ SUR PROJETS PERSONNELS (ASSISTÉS PAR IA)
  // =========================================================================
  {
    name: 'PySpark Medallion & Contrat qualité Pandera',
    category: 'data-cloud',
    tier: 'project',
    proofs: ['PulseLake MLOps'],
  },
  {
    name: 'Redpanda / Kafka Streaming',
    category: 'data-cloud',
    tier: 'project',
    proofs: ['PulseLake MLOps'],
  },
  {
    name: 'dbt Core (DuckDB local & cible GCP BigQuery)',
    category: 'data-cloud',
    tier: 'project',
    proofs: ['PulseLake MLOps'],
  },
  {
    name: 'PostgreSQL 16 (pgvector, tsvector) & Redis 7',
    category: 'data-cloud',
    tier: 'project',
    proofs: ['AgentFlow Studio'],
  },
  {
    name: 'FastAPI (REST / SSE) & Pydantic v2',
    category: 'full-stack',
    tier: 'project',
    proofs: ['AgentFlow Studio', 'PulseLake MLOps'],
  },
  {
    name: 'React 19, Vite, Tailwind CSS & Vitest',
    category: 'full-stack',
    tier: 'project',
    proofs: ['AgentFlow Studio', 'Portfolio'],
  },
  {
    name: 'LangGraph, RAG Hybride (RRF) & Cache sémantique Redis',
    category: 'ai-mlops',
    tier: 'project',
    proofs: ['AgentFlow Studio'],
  },
  {
    name: 'LightGBM, MLflow Registry & Evidently AI (drift)',
    category: 'ai-mlops',
    tier: 'project',
    proofs: ['PulseLake MLOps'],
  },
  {
    name: 'Pytest, Ruff & Mypy (strict)',
    category: 'quality-devops',
    tier: 'project',
    proofs: ['AgentFlow Studio', 'PulseLake MLOps'],
  },
  {
    name: 'Docker Compose, GitHub Actions, Prometheus & Grafana',
    category: 'quality-devops',
    tier: 'project',
    proofs: ['AgentFlow Studio', 'PulseLake MLOps'],
  },
  {
    name: 'Notions Terraform & Kubernetes (validation CI kubeconform)',
    category: 'quality-devops',
    tier: 'project',
    proofs: ['PulseLake MLOps'],
  },
];

export const CANDIDATE_PROFILE = {
  fullName: 'Benjamin PEQUIN',
  monogram: 'B.P',
  email: 'pequinb@gmail.com',
  githubUrl: 'https://github.com/Benawll',
  linkedinUrl: 'https://www.linkedin.com/in/benjamin-p%C3%A9quin',
  cvPath: '/cv/Benjamin-Pequin-CV.pdf?v=3',
  toeicScore: 845,
} as const;
