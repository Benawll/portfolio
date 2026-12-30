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
  name: LocalizedText;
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
    name: {
      fr: 'Python (ETL, traitement de données, Pandas, NumPy)',
      en: 'Python (ETL, data processing, Pandas, NumPy)',
    },
    category: 'data-cloud',
    tier: 'core',
    proofs: ['ENGIE Vianeo', 'Umeå University', 'PulseLake', 'AgentFlow'],
  },
  {
    name: {
      fr: 'AWS (Lambda, S3, EventBridge, Athena, Secrets Manager)',
      en: 'AWS (Lambda, S3, EventBridge, Athena, Secrets Manager)',
    },
    category: 'data-cloud',
    tier: 'core',
    proofs: ['ENGIE Vianeo'],
  },
  {
    name: {
      fr: 'Databricks (prototypage), Parquet / Avro & Power BI',
      en: 'Databricks (prototyping), Parquet / Avro & Power BI',
    },
    category: 'data-cloud',
    tier: 'core',
    proofs: ['ENGIE Vianeo'],
  },
  {
    name: {
      fr: 'SQL / SOQL, Oracle, PostgreSQL & MySQL',
      en: 'SQL / SOQL, Oracle, PostgreSQL & MySQL',
    },
    category: 'data-cloud',
    tier: 'core',
    proofs: ['Sopra Steria', 'ENGIE Vianeo', 'ENGIE Digital', 'Albearson'],
  },
  {
    name: {
      fr: 'Java 17 (Quarkus, Spring Boot), JPA / JPQL & MapStruct',
      en: 'Java 17 (Quarkus, Spring Boot), JPA / JPQL & MapStruct',
    },
    category: 'full-stack',
    tier: 'core',
    proofs: ['Sopra Steria', 'ENGIE Digital'],
  },
  {
    name: {
      fr: 'Angular & TypeScript',
      en: 'Angular & TypeScript',
    },
    category: 'full-stack',
    tier: 'core',
    proofs: ['Sopra Steria', 'ENGIE Digital'],
  },
  {
    name: {
      fr: 'Architecture Hexagonale, Clean Arch & API REST / Swagger',
      en: 'Hexagonal Architecture, Clean Arch & REST / Swagger APIs',
    },
    category: 'full-stack',
    tier: 'core',
    proofs: ['Sopra Steria', 'ENGIE Digital', 'AgentFlow Studio'],
  },
  {
    name: {
      fr: 'PHP (MVC), JavaScript / AJAX & Bootstrap',
      en: 'PHP (MVC), JavaScript / AJAX & Bootstrap',
    },
    category: 'full-stack',
    tier: 'core',
    proofs: ['Albearson'],
  },
  {
    name: {
      fr: 'PyTorch, Hugging Face (DistilBERT, Flan-T5) & Scikit-learn',
      en: 'PyTorch, Hugging Face (DistilBERT, Flan-T5) & Scikit-learn',
    },
    category: 'ai-mlops',
    tier: 'core',
    proofs: ['Umeå University (NLP)'],
  },
  {
    name: {
      fr: 'TensorFlow / Keras, CNN, ResNet, Transformers & DQN',
      en: 'TensorFlow / Keras, CNN, ResNet, Transformers & DQN',
    },
    category: 'ai-mlops',
    tier: 'core',
    proofs: ['Umeå University (AV & NLP)'],
  },
  {
    name: {
      fr: 'Cypress (Gherkin), JUnit, GitLab CI, Concourse & SonarQube',
      en: 'Cypress (Gherkin), JUnit, GitLab CI, Concourse & SonarQube',
    },
    category: 'quality-devops',
    tier: 'core',
    proofs: ['Sopra Steria'],
  },
  {
    name: {
      fr: 'Bonnes pratiques sécurité (SecuredQuery, AWS Secrets Manager, requêtes préparées, rôles)',
      en: 'Security best practices (SecuredQuery, AWS Secrets Manager, prepared statements, RBAC roles)',
    },
    category: 'quality-devops',
    tier: 'core',
    proofs: ['ENGIE Digital', 'ENGIE Vianeo', 'Albearson'],
  },

  // =========================================================================
  // TIER 2 — MIS EN ŒUVRE SUR PROJETS PERSONNELS (ARCHITECTURE, DOCKER & CI)
  // =========================================================================
  {
    name: {
      fr: 'PySpark Medallion & Contrat qualité Pandera',
      en: 'PySpark Medallion & Pandera data contract',
    },
    category: 'data-cloud',
    tier: 'project',
    proofs: ['PulseLake MLOps'],
  },
  {
    name: {
      fr: 'Redpanda / Kafka Streaming',
      en: 'Redpanda / Kafka Streaming',
    },
    category: 'data-cloud',
    tier: 'project',
    proofs: ['PulseLake MLOps'],
  },
  {
    name: {
      fr: 'dbt Core (DuckDB local & cible GCP BigQuery)',
      en: 'dbt Core (local DuckDB & GCP BigQuery target)',
    },
    category: 'data-cloud',
    tier: 'project',
    proofs: ['PulseLake MLOps'],
  },
  {
    name: {
      fr: 'PostgreSQL 16 (pgvector, tsvector) & Redis 7',
      en: 'PostgreSQL 16 (pgvector, tsvector) & Redis 7',
    },
    category: 'data-cloud',
    tier: 'project',
    proofs: ['AgentFlow Studio'],
  },
  {
    name: {
      fr: 'FastAPI (REST / SSE) & Pydantic v2',
      en: 'FastAPI (REST / SSE) & Pydantic v2',
    },
    category: 'full-stack',
    tier: 'project',
    proofs: ['AgentFlow Studio', 'PulseLake MLOps'],
  },
  {
    name: {
      fr: 'React 19, Vite, Tailwind CSS & Vitest',
      en: 'React 19, Vite, Tailwind CSS & Vitest',
    },
    category: 'full-stack',
    tier: 'project',
    proofs: ['AgentFlow Studio', 'Portfolio'],
  },
  {
    name: {
      fr: 'LangGraph, RAG Hybride (RRF) & Cache sémantique Redis',
      en: 'LangGraph, Hybrid RAG (RRF) & Redis semantic cache',
    },
    category: 'ai-mlops',
    tier: 'project',
    proofs: ['AgentFlow Studio'],
  },
  {
    name: {
      fr: 'LightGBM, MLflow Registry & Evidently AI (drift)',
      en: 'LightGBM, MLflow Registry & Evidently AI (drift)',
    },
    category: 'ai-mlops',
    tier: 'project',
    proofs: ['PulseLake MLOps'],
  },
  {
    name: {
      fr: 'Pytest, Ruff & Mypy (strict)',
      en: 'Pytest, Ruff & Mypy (strict)',
    },
    category: 'quality-devops',
    tier: 'project',
    proofs: ['AgentFlow Studio', 'PulseLake MLOps'],
  },
  {
    name: {
      fr: 'Docker Compose, GitHub Actions, Prometheus & Grafana',
      en: 'Docker Compose, GitHub Actions, Prometheus & Grafana',
    },
    category: 'quality-devops',
    tier: 'project',
    proofs: ['AgentFlow Studio', 'PulseLake MLOps'],
  },
  {
    name: {
      fr: 'Notions Terraform & Kubernetes (validation CI kubeconform)',
      en: 'Basic Terraform & Kubernetes (CI kubeconform validation)',
    },
    category: 'quality-devops',
    tier: 'project',
    proofs: ['PulseLake MLOps'],
  },
];

export const CANDIDATE_PROFILE = {
  fullName: 'Benjamin PÉQUIN',
  monogram: 'B.P',
  email: 'pequinb@gmail.com',
  githubUrl: 'https://github.com/Benawll',
  linkedinUrl: 'https://www.linkedin.com/in/benjamin-p%C3%A9quin',
  cvPath: '/cv/Benjamin-Pequin-CV.pdf?v=4',
  toeicScore: 845,
} as const;
