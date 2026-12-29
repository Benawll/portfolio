import type { LocalizedText } from '../i18n/LanguageContext';

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
  detail?: LocalizedText;
}

export interface ProjectMedia {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  type: 'image' | 'video';
}

export interface EngineeringDecision {
  title: LocalizedText;
  description: LocalizedText;
}

export interface AiAudit {
  cardSummary: LocalizedText;
  points: LocalizedText[];
}

export interface Project {
  id: string;
  slug: string;
  index: string;
  name: string;
  year: string;
  repoUrl: string;
  category: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  role: LocalizedText;
  methodology: LocalizedText;
  aiAudit: AiAudit;
  ciValidation?: LocalizedText;
  highlightMetrics: ProjectMetric[];
  allMetrics: ProjectMetric[];
  media: ProjectMedia[];
  problem: LocalizedText;
  architectureSummary: LocalizedText;
  decisions: EngineeringDecision[];
  limitations: LocalizedText[];
  stack: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 'pulselake-mlops',
    slug: 'pulselake-mlops',
    index: '01',
    name: 'PulseLake MLOps',
    year: '2026',
    repoUrl: 'https://github.com/Benawll/PulseLake-MLOps',
    category: {
      fr: 'Projet personnel · Data Engineering & ML (télémétrie VE)',
      en: 'Personal project · Data Engineering & ML (EV Telemetry)',
    },
    tagline: {
      fr: 'Pipeline local bout-en-bout sur télémétrie synthétique de bornes VE : Redpanda, PySpark Medallion, dbt Core (DuckDB), prédiction LightGBM t→t+1 (MLflow) et drift Evidently AI.',
      en: 'Local end-to-end pipeline on synthetic EV charging telemetry: Redpanda, PySpark Medallion, dbt Core (DuckDB), t→t+1 LightGBM prediction (MLflow), and Evidently AI drift checks.',
    },
    summary: {
      fr: "Projet personnel conçu dans le prolongement de mon stage chez ENGIE Vianeo (mobilité électrique, budget 0 €) : ingestion de 100 000 événements synthétiques dans Redpanda, couches Bronze/Silver/Quarantine/Gold en PySpark, modèles dbt testés sur DuckDB, prédiction de panne à court terme (t → t+1) avec découpage chronologique sous MLflow, API FastAPI et monitoring Evidently AI.",
      en: 'Personal project extending my ENGIE Vianeo internship (EV mobility, €0 budget): 100,000 synthetic events ingested into Redpanda, Bronze/Silver/Quarantine/Gold layers in PySpark, dbt analytics models tested on DuckDB, chronological t → t+1 fault prediction tracked in MLflow, FastAPI scoring API, and Evidently AI drift monitoring.',
    },
    role: {
      fr: 'Architecture, cadrage technique, tests/sécurité & audit critique de workflows IA',
      en: 'Architecture, technical scoping, testing/security & critical audit of AI workflows',
    },
    methodology: {
      fr: "J'ai défini le cas d'usage métier (en écho à mon stage chez ENGIE Vianeo), le schéma Medallion, les règles de quarantaine et les critères de validation CI. L'implémentation a été accélérée à l'aide d'agents de développement IA (Antigravity), suivie d'une reprise critique : correction d'un biais initial de séparabilité ML (passage d'une classification instantanée à une prédiction chronologique `t → t+1` avec bruit), exécution réelle de la stack Docker (Redpanda, MinIO, MLflow, Prometheus) et vérification complète des tests.",
      en: 'I defined the domain use case (echoing my ENGIE Vianeo internship), Medallion layout, quarantine rules, and CI quality gates. Implementation was accelerated using AI coding agents (Antigravity), followed by a critical review pass: fixing an initial ML separability bias (moving from instantaneous classification to noisy chronological `t → t+1` prediction), running the full local Docker stack (Redpanda, MinIO, MLflow, Prometheus), and verifying all automated tests.',
    },
    aiAudit: {
      cardSummary: {
        fr: "Rejet d'un F1 artificiel (~0.999) dû à une fuite temporelle → prédiction chronologique t → t+1 (F1 0.7193, ROC-AUC 0.884) et remplacement des UDF Python par des expressions PySpark natives.",
        en: 'Rejected an artificial ~0.999 F1 caused by temporal leakage → switched to chronological t → t+1 prediction (F1 0.7193, ROC-AUC 0.884) and replaced Python UDFs with native PySpark expressions.',
      },
      points: [
        {
          fr: "Fuite temporelle détectée et corrigée : la première version prédisait `connector_status == 'FAULT'` sur la même ligne (F1 artificiel ~0.999). Reprise vers une prédiction chronologique `t → t+1` (`next_event_fault`) sur split 80/20 (F1 `0.7193`, ROC-AUC `0.884`, PR-AUC `0.612`).",
          en: 'Temporal leakage detected and fixed: the initial draft predicted `connector_status == "FAULT"` on the same row (~0.999 artificial F1). Reworked into chronological `t → t+1` prediction (`next_event_fault`) with an 80/20 split (F1 `0.7193`, ROC-AUC `0.884`, PR-AUC `0.612`).',
        },
        {
          fr: "Exécution distribuée propre : remplacement d'UDF Python coûteuses par des expressions PySpark natives `F.col(...)` miroir du contrat Pandera, isolant les 4 887 anomalies (4.89%) sans collecte driver.",
          en: 'Clean Spark execution: replaced slow Python UDFs with native PySpark `F.col(...)` expressions mirroring the Pandera contract, routing all 4,887 anomalies (4.89%) without driver collection.',
        },
      ],
    },
    ciValidation: {
      fr: '13/13 Pytest · 0 erreur Ruff · terraform validate OK · kubeconform -strict 4/4 valides (validation statique CI)',
      en: '13/13 Pytest · 0 Ruff errors · terraform validate OK · kubeconform -strict 4/4 valid (static CI validation)',
    },
    highlightMetrics: [
      {
        label: { fr: 'Ingestion Redpanda', en: 'Redpanda Ingestion' },
        value: '31 504 evt/s',
        detail: { fr: '100k msg · 3.17 s', en: '100k msgs · 3.17 s' },
      },
      {
        label: { fr: 'LightGBM (t → t+1)', en: 'LightGBM (t → t+1)' },
        value: 'F1 0.719',
        detail: { fr: 'ROC-AUC 0.884', en: 'ROC-AUC 0.884' },
      },
      {
        label: { fr: 'Tests dbt & qualité', en: 'dbt & Quality Tests' },
        value: '31 / 31',
        detail: { fr: '4 modèles · 27 tests', en: '4 models · 27 tests' },
      },
    ],
    allMetrics: [
      {
        label: { fr: 'Streaming Redpanda (Docker)', en: 'Redpanda Streaming (Docker)' },
        value: '31 504 evt/s',
        detail: {
          fr: '100 000 événements synthétiques en 3.17 s (9.28 MiB dans ev_telemetry)',
          en: '100,000 synthetic events in 3.17 s (9.28 MiB in ev_telemetry)',
        },
      },
      {
        label: { fr: 'PySpark Medallion (local)', en: 'PySpark Medallion (local)' },
        value: '39.66 s',
        detail: {
          fr: 'Bronze 100k → Silver 93 069 · Quarantine 4 887 (4.89%) · 2 044 doublons',
          en: 'Bronze 100k → Silver 93,069 · Quarantine 4,887 (4.89%) · 2,044 duplicates',
        },
      },
      {
        label: { fr: 'dbt Core (DuckDB)', en: 'dbt Core (DuckDB)' },
        value: '31 / 31 pass',
        detail: {
          fr: '4 modèles analytiques + 27 tests qualité en 1.60 s dbt (5.49 s total)',
          en: '4 analytics models + 27 data tests in 1.60 s dbt (5.49 s wall)',
        },
      },
      {
        label: { fr: 'LightGBM + MLflow (t → t+1)', en: 'LightGBM + MLflow (t → t+1)' },
        value: 'F1 0.7193',
        detail: {
          fr: 'Split chronologique 80/20 (70 931 / 17 733) · Prec 0.739 · Rec 0.700 · ROC-AUC 0.884 · PR-AUC 0.612',
          en: 'Chronological 80/20 split (70,931 / 17,733) · Prec 0.739 · Rec 0.700 · ROC-AUC 0.884 · PR-AUC 0.612',
        },
      },
      {
        label: { fr: 'Drift contrôlé Evidently AI', en: 'Evidently AI Controlled Drift' },
        value: '4 / 5 colonnes',
        detail: {
          fr: 'drift_share: 0.8 en 4.13 s (93 069 réf vs 5 000 batch dérivé)',
          en: 'drift_share: 0.8 in 4.13 s (93,069 ref vs 5,000 drifted batch)',
        },
      },
      {
        label: { fr: 'Scoring FastAPI /predict', en: 'FastAPI /predict Scoring' },
        value: '5.99 / 7.98 ms',
        detail: {
          fr: 'P50 / P95 sur 100 requêtes HTTP locales + Prometheus /metrics',
          en: 'P50 / P95 over 100 local HTTP requests + Prometheus /metrics',
        },
      },
    ],
    media: [
      {
        src: '/media/pulselake-mlflow.webp?v=2',
        alt: {
          fr: 'Interface MLflow présentant le run lightgbm-fault-classifier et les métriques chronologiques t+1',
          en: 'MLflow UI displaying the lightgbm-fault-classifier run and chronological t+1 metrics',
        },
        caption: {
          fr: 'MLflow Tracking & Registry (Docker + MinIO) : Run LightGBM t→t+1 (F1 0.7193, ROC-AUC 0.8838, PR-AUC 0.6124)',
          en: 'MLflow Tracking & Registry (Docker + MinIO): LightGBM t→t+1 run (F1 0.7193, ROC-AUC 0.8838, PR-AUC 0.6124)',
        },
        type: 'image',
      },
      {
        src: '/media/pulselake-console.webp?v=2',
        alt: {
          fr: 'Redpanda Console affichant le topic ev_telemetry avec 100 000 messages ingérés',
          en: 'Redpanda Console showing topic ev_telemetry with 100,000 ingested messages',
        },
        caption: {
          fr: 'Redpanda Console : Topic ev_telemetry (100 000 messages, 9.28 MiB ingérés en 3.17 s)',
          en: 'Redpanda Console: ev_telemetry topic (100,000 messages, 9.28 MiB ingested in 3.17 s)',
        },
        type: 'image',
      },
      {
        src: '/media/pulselake-evidently.webp?v=2',
        alt: {
          fr: 'Rapport HTML Evidently AI détectant une dérive contrôlée sur 4 colonnes sur 5',
          en: 'Evidently AI HTML report detecting controlled drift across 4 out of 5 columns',
        },
        caption: {
          fr: 'Rapport Evidently AI : Détection de dérive sur batch synthétique dérivé (drift_share: 0.8)',
          en: 'Evidently AI Report: Drift detection on shifted synthetic batch (drift_share: 0.8)',
        },
        type: 'image',
      },
    ],
    problem: {
      fr: "Traiter de la télémétrie de bornes de recharge VE nécessite d'isoler les événements corrompus sans bloquer le pipeline, de produire des indicateurs SLA testés en SQL, d'évaluer un modèle de risque de panne sans fuite temporelle et de détecter les dérives de distribution avant dégradation du scoring.",
      en: 'Processing EV charging telemetry requires isolating corrupted events without stalling the pipeline, producing tested SQL SLA metrics, evaluating fault-risk models without temporal leakage, and catching distribution shifts before scoring degrades.',
    },
    architectureSummary: {
      fr: 'Producteur Python (100k événements synthétiques) → Redpanda/Kafka (`ev_telemetry`) → PySpark Medallion (Bronze, Silver, Quarantine, Gold Parquet avec règles natives miroir du contrat Pandera) → dbt Core (DuckDB local + cible BigQuery) → LightGBM (`t → t+1`, split chronologique 80/20) + MLflow/MinIO → FastAPI `/predict` + Prometheus + Evidently AI, avec packaging Terraform et Kubernetes validé statiquement en CI.',
      en: 'Python producer (100k synthetic events) → Redpanda/Kafka (`ev_telemetry`) → PySpark Medallion (Bronze, Silver, Quarantine, Gold Parquet with native Spark rules mirroring the Pandera contract) → dbt Core (local DuckDB + BigQuery target) → LightGBM (`t → t+1`, chronological 80/20 split) + MLflow/MinIO → FastAPI `/predict` + Prometheus + Evidently AI, with Terraform and Kubernetes validated statically in CI.',
    },
    decisions: [
      {
        title: {
          fr: 'Prédiction chronologique t → t+1 plutôt que classification instantanée',
          en: 'Chronological t → t+1 prediction instead of instantaneous classification',
        },
        description: {
          fr: "Lors de l'audit initial, prédire `connector_status == 'FAULT'` sur la même ligne produisait un F1 artificiel (~0.999). Le générateur simule désormais des transitions réalistes (`NORMAL → PRE_FAULT → FAULT`) avec bruit, et l'entraînement prédit `next_event_fault` sur un découpage chronologique 80/20 évalué avec `PR-AUC` (0.6124) et `ROC-AUC` (0.8838).",
          en: 'During the initial audit, predicting `connector_status == "FAULT"` on the same row yielded an artificial ~0.999 F1. The generator now models noisy `NORMAL → PRE_FAULT → FAULT` transitions, and training predicts `next_event_fault` using a strict chronological 80/20 split evaluated with `PR-AUC` (0.6124) and `ROC-AUC` (0.8838).',
        },
      },
      {
        title: {
          fr: 'Règles de quarantaine PySpark natives miroir du contrat Pandera',
          en: 'Native PySpark quarantine rules mirroring the Pandera contract',
        },
        description: {
          fr: 'Le contrat `SILVER_PANDERA_SCHEMA` est testé unitairement avec Pandera, tandis que le job Spark exécute ses règles en expressions natives `F.col(...)` pour router les 4 887 anomalies (4.89%) en quarantaine sans coût de sérialisation UDF Python ni collecte driver.',
          en: 'The authoritative `SILVER_PANDERA_SCHEMA` is unit-tested via Pandera, while the Spark job executes an exact mirror as native `F.col(...)` expressions to quarantine all 4,887 anomalies (4.89%) without Python UDF overhead or driver collection.',
        },
      },
      {
        title: {
          fr: 'Double cible dbt Core & validation statique Terraform / Kubernetes',
          en: 'Dual dbt Core targets & static Terraform / Kubernetes CI gates',
        },
        description: {
          fr: "DuckDB permet d'exécuter les 4 modèles et 27 tests dbt en ~1.6 s en CI gratuite, tandis que les modules Terraform BigQuery et les manifestes Kubernetes (incluant un `initContainer` `fetch-model` avant montage lecture seule) sont vérifiés par `terraform validate` et `kubeconform -strict`.",
          en: 'DuckDB validates all 4 models and 27 dbt tests in ~1.6 s on free CI, while BigQuery Terraform modules and Kubernetes manifests (including a `fetch-model` `initContainer` populating the read-only model volume) are verified via `terraform validate` and `kubeconform -strict`.',
        },
      },
    ],
    limitations: [
      {
        fr: 'Données entièrement synthétiques : les scénarios d’anomalies (~5 %), de doublons (~2 %) et de dérive (4/5 colonnes) sont injectés volontairement pour valider la chaîne de bout en bout ; les métriques ML valident la méthodologie, pas un parc de bornes réelles.',
        en: 'Fully synthetic dataset: anomalies (~5%), duplicates (~2%), and distribution shifts (4/5 columns) are injected intentionally to test the pipeline end to end; ML metrics validate methodology rather than real-world hardware performance.',
      },
      {
        fr: "PySpark sous Windows : les 100 000 messages sont bien ingérés dans Redpanda Docker (`--sink kafka`), mais le job Spark local lit en `--source file` sur Windows natif (le connecteur Maven `spark-sql-kafka` requiert Hadoop/Linux).",
        en: 'PySpark on native Windows: all 100,000 events are ingested into Docker Redpanda (`--sink kafka`), while local Windows Spark runs in `--source file` mode (the Maven `spark-sql-kafka` connector requires a Linux/Hadoop environment).',
      },
      {
        fr: 'Infrastructure cloud non déployée (budget 0 €) : Terraform (GCP BigQuery) et Kubernetes sont validés statiquement en CI mais non provisionnés en production ; en production réelle, il faudrait ajouter Delta/Iceberg, un orchestrateur (Airflow/Dagster) et un Feature Store en ligne.',
        en: 'Cloud infrastructure not deployed (€0 budget): Terraform (GCP BigQuery) and Kubernetes are validated statically in CI rather than provisioned live; production rollout would add Delta/Iceberg ACID tables, Airflow/Dagster orchestration, and an online Feature Store.',
      },
    ],
    stack: [
      'Python',
      'Redpanda / Kafka',
      'PySpark',
      'Pandera',
      'dbt Core',
      'DuckDB',
      'LightGBM',
      'MLflow',
      'MinIO',
      'Evidently AI',
      'FastAPI',
      'Prometheus',
      'Docker Compose',
      'GitHub Actions',
      'Terraform (CI)',
      'Kubernetes (CI)',
    ],
  },
  {
    id: 'agentflow-studio',
    slug: 'agentflow-studio',
    index: '02',
    name: 'AgentFlow Studio',
    year: '2026',
    repoUrl: 'https://github.com/Benawll/Agentflow-studio',
    category: {
      fr: 'Projet personnel · Full-Stack Python/React & IA Appliquée',
      en: 'Personal project · Full-Stack Python/React & Applied AI',
    },
    tagline: {
      fr: 'Application Full-Stack (FastAPI + React 19) en architecture hexagonale : agent LangGraph, RAG hybride PostgreSQL (pgvector + FTS RRF), cache sémantique Redis et observabilité Grafana.',
      en: 'Full-Stack app (FastAPI + React 19) in Hexagonal Architecture: LangGraph agent, PostgreSQL Hybrid RAG (pgvector + FTS RRF), Redis semantic cache, and Grafana observability.',
    },
    summary: {
      fr: "Projet personnel transposant en Python/React l'architecture hexagonale pratiquée en Java/Angular chez Sopra Steria et ENGIE Digital : graphe LangGraph à 3 nœuds, recherche hybride PostgreSQL (`pgvector` + `tsvector` fusionnés par RRF `k=60`), cache sémantique Redis mesuré face à un vrai LLM (Gemini Free Tier), webhooks idempotents avec DLQ et dashboard Prometheus/Grafana.",
      en: 'Personal project applying the Hexagonal Architecture practiced in Java/Angular at Sopra Steria and ENGIE Digital to Python/React: 3-node LangGraph workflow, PostgreSQL Hybrid RAG (`pgvector` + `tsvector` fused via RRF `k=60`), Redis semantic cache benchmarked against a real LLM (Gemini Free Tier), idempotent webhooks with DLQ, and Prometheus/Grafana monitoring.',
    },
    role: {
      fr: 'Architecture, cadrage technique, tests/sécurité & audit critique de workflows IA',
      en: 'Architecture, technical scoping, testing/security & critical audit of AI workflows',
    },
    methodology: {
      fr: "J'ai défini le périmètre MVP, le découpage hexagonal (`domain/`, `application/`, `adapters/`), les 3 ADR et les critères de tests. L'implémentation a été accélérée par des agents IA (Antigravity), puis j'ai repris l'évaluation pour séparer strictement le smoke-test CI mocké d'un vrai benchmark Docker (PostgreSQL/`pgvector`, Redis 7 et Gemini Free Tier réel) et documenter honnêtement les limites du prototype.",
      en: 'I defined the MVP scope, hexagonal layering (`domain/`, `application/`, `adapters/`), 3 ADRs, and test gates. Implementation was accelerated with AI coding agents (Antigravity), then I reworked evaluation to strictly separate the mocked CI smoke-test from a live Docker benchmark (PostgreSQL/`pgvector`, Redis 7, and real Gemini Free Tier) and document concrete prototype limitations.',
    },
    aiAudit: {
      cardSummary: {
        fr: 'Ports hexagonaux stricts (zéro couplage SDK), séparation nette entre CI mockée et benchmark live Gemini sous Docker (1.60 s → 47.7 ms via Redis) et garde-fou citations structurel.',
        en: 'Strict hexagonal ports (zero SDK coupling), clean split between mocked CI and live Docker Gemini benchmark (1.60 s → 47.7 ms via Redis), and structural citation guardrail.',
      },
      points: [
        {
          fr: 'Ports hexagonaux stricts : isolation du domaine derrière `LLMPort`, `DocumentStorePort` et `SemanticCachePort` pour refuser tout couplage direct aux SDK LLM générés.',
          en: 'Strict hexagonal ports: isolated domain logic behind `LLMPort`, `DocumentStorePort`, and `SemanticCachePort` to prevent direct coupling to generated LLM SDK calls.',
        },
        {
          fr: 'CI mockée vs benchmark live Docker : séparation explicite empêchant de confondre latence mockée et latence réelle ; mesures live Gemini Free Tier (`1.60 s` → `47.7 ms` P50 avec cache sémantique Redis).',
          en: 'Mocked CI vs live Docker benchmark: explicit boundary preventing mock latency from being reported as LLM latency; live Gemini Free Tier run (`1.60 s` → `47.7 ms` P50 via Redis semantic cache).',
        },
        {
          fr: 'Citations structurelles & limites explicites : garde-fou `CitationRequiredError` imposé dans le domaine, en documentant honnêtement l’absence d’évaluation sémantique RAGAS / LLM-as-a-judge et le statut prototype local.',
          en: 'Structural citations & explicit limits: domain-enforced `CitationRequiredError` guardrail, honestly documenting the lack of semantic RAGAS / LLM-as-a-judge scoring and local prototype status.',
        },
      ],
    },
    highlightMetrics: [
      {
        label: { fr: 'Cold vs Warm (Live)', en: 'Cold vs Warm (Live)' },
        value: '1.6 s → 48 ms',
        detail: { fr: 'Gemini vs cache Redis', en: 'Gemini vs Redis hit' },
      },
      {
        label: { fr: 'Tests automatisés', en: 'Automated Tests' },
        value: '54 + 12',
        detail: { fr: '94% back · 80% front', en: '94% back · 80% front' },
      },
      {
        label: { fr: 'Recall@5 (RRF)', en: 'Recall@5 (RRF)' },
        value: '96.0%',
        detail: { fr: '12 docs · 30 chunks', en: '12 docs · 30 chunks' },
      },
    ],
    allMetrics: [
      {
        label: { fr: 'Latence Cold P50 / P95 (Live)', en: 'Live Cold Latency P50 / P95' },
        value: '1.60 s / 9.35 s',
        detail: {
          fr: 'Stack Docker 6 conteneurs : PostgreSQL/pgvector + Gemini Free Tier réel (25 RAG)',
          en: '6-container Docker stack: PostgreSQL/pgvector + real Gemini Free Tier (25 RAG)',
        },
      },
      {
        label: { fr: 'Latence Warm P50 / P95 (Redis)', en: 'Live Warm Latency P50 / P95' },
        value: '47.7 / 48.3 ms',
        detail: {
          fr: 'Cache hit sémantique Redis (~33.6× plus rapide en P50 / ~193× en P95)',
          en: 'Redis semantic cache hit (~33.6× faster P50 / ~193× faster P95)',
        },
      },
      {
        label: { fr: 'Cache sémantique Redis', en: 'Redis Semantic Cache' },
        value: '16.0% hits',
        detail: {
          fr: '4/25 RAG (2/2 exacts + 2/2 paraphrases, 0 faux positif, ~1 921 tokens économisés)',
          en: '4/25 RAG (2/2 exact + 2/2 paraphrases, 0 false positives, ~1,921 tokens saved)',
        },
      },
      {
        label: { fr: 'Recall@5 (Hybrid RRF)', en: 'Recall@5 (Hybrid RRF)' },
        value: '96.0%',
        detail: {
          fr: '24/25 requêtes sur corpus de test de 12 docs / 30 chunks (pgvector + tsvector)',
          en: '24/25 queries on 12-doc / 30-chunk test corpus (pgvector + tsvector)',
        },
      },
      {
        label: { fr: 'Garde-fou Citations', en: 'Citation Grounding Guardrail' },
        value: '100.0%',
        detail: {
          fr: 'Validation structurelle : 25/25 réponses rattachées à des chunks indexés',
          en: 'Structural guardrail: 25/25 answers grounded in indexed source chunks',
        },
      },
      {
        label: { fr: 'Qualité & Tests CI', en: 'CI Tests & Static Checks' },
        value: '54 Pytest · 12 Vitest',
        detail: {
          fr: '94% couverture back · 79.85% front · ruff & mypy strict à 0 erreur',
          en: '94% backend coverage · 79.85% frontend · 0 ruff & strict mypy errors',
        },
      },
    ],
    media: [
      {
        src: '/media/agentflow-ui.webp?v=2',
        alt: {
          fr: "Interface React 19 d'AgentFlow Studio avec réponse RAG, citations cliquables, Trace Inspector rempli et métriques Prometheus",
          en: 'AgentFlow Studio React 19 UI with grounded RAG answer, clickable citations, populated Trace Inspector, and Prometheus metrics',
        },
        caption: {
          fr: 'Interface React 19 : Streaming SSE, citations cliquables, Trace Inspector (router → hybrid_rag) et métriques live',
          en: 'React 19 UI: SSE streaming, clickable citations, Trace Inspector (router → hybrid_rag), and live metrics',
        },
        type: 'image',
      },
      {
        src: '/media/agentflow-grafana.webp?v=2',
        alt: {
          fr: 'Dashboard Grafana AgentFlow Studio alimenté par Prometheus lors du benchmark Docker live',
          en: 'Grafana AgentFlow Studio dashboard fed by Prometheus during the live Docker benchmark',
        },
        caption: {
          fr: 'Observabilité Prometheus & Grafana : Latence P50/P95, cache hit rate sémantique (session cumulée benchmark + UI), tokens et webhooks',
          en: 'Prometheus & Grafana observability: P50/P95 latency, semantic cache hit rate (cumulative benchmark + UI session), tokens, and webhooks',
        },
        type: 'image',
      },
    ],
    problem: {
      fr: "Beaucoup de prototypes RAG couplent directement la logique métier aux SDK LLM, manquent de traçabilité sur les sources et mélangent tests unitaires mockés et mesures de latence réelles. AgentFlow Studio isole le domaine derrière des ports stricts pour tester en CI à 0 € tout en permettant un benchmark réel sous Docker.",
      en: 'Many RAG prototypes tightly couple business logic to LLM SDKs, lack source traceability, and conflate mocked unit tests with real latency numbers. AgentFlow Studio isolates domain logic behind strict ports for €0 CI testing while supporting real Docker benchmarking.',
    },
    architectureSummary: {
      fr: 'Architecture hexagonale (`domain/`, `application/`, `adapters/`) exposée via FastAPI REST/SSE et interface React 19 / TypeScript, orchestrant un graphe LangGraph à 3 nœuds (`router → hybrid_rag | webhook_tool`), PostgreSQL 16 + `pgvector` + `tsvector` (RRF `k=60`), Redis 7 (cache sémantique & DLQ) et Prometheus/Grafana.',
      en: 'Hexagonal Architecture (`domain/`, `application/`, `adapters/`) exposed via FastAPI REST/SSE and React 19 / TypeScript UI, orchestrating a 3-node LangGraph graph (`router → hybrid_rag | webhook_tool`), PostgreSQL 16 + `pgvector` + `tsvector` (RRF `k=60`), Redis 7 (semantic cache & DLQ), and Prometheus/Grafana.',
    },
    decisions: [
      {
        title: {
          fr: 'ADR-001 : PostgreSQL + pgvector plutôt qu’une base vectorielle dédiée',
          en: 'ADR-001: PostgreSQL + pgvector over a dedicated vector database',
        },
        description: {
          fr: 'Unification de la recherche dense (`pgvector` cosinus) et lexicale (`tsvector` FTS) fusionnées par Reciprocal Rank Fusion (`k=60`) dans une seule base relationnelle transactionnelle à 0 €.',
          en: 'Unified dense (`pgvector` cosine) and lexical (`tsvector` FTS) retrieval fused via Reciprocal Rank Fusion (`k=60`) inside a single transactional database at €0 cost.',
        },
      },
      {
        title: {
          fr: 'ADR-002 : Séparation stricte CI mockée vs benchmark Docker live',
          en: 'ADR-002: Strict separation between mocked CI smoke-test and live Docker benchmark',
        },
        description: {
          fr: "Grâce aux ports hexagonaux (`LLMPort`, `DocumentStorePort`, `SemanticCachePort`), la CI exécute un smoke-test fonctionnel rapide à 0 € sans jamais rapporter la latence mockée comme latence LLM ; les latences P50/P95 sont mesurées sur la vraie stack Docker avec Gemini.",
          en: 'Thanks to hexagonal ports (`LLMPort`, `DocumentStorePort`, `SemanticCachePort`), CI runs a fast €0 functional smoke-test without ever reporting mock latency as LLM latency; P50/P95 latencies are measured on the live Docker stack with Gemini.',
        },
      },
      {
        title: {
          fr: 'ADR-003 : Cache sémantique Redis & webhooks idempotents avec DLQ',
          en: 'ADR-003: Redis semantic cache & idempotent webhooks with DLQ',
        },
        description: {
          fr: 'Le cache Redis (seuil cosinus `0.70` sur embeddings 384-d) ramène la latence P50 de `1.60 s` à `47.7 ms` sur requêtes répétées ou paraphrasées, couplé à un dispatcher webhook avec clé d’idempotence, backoff exponentiel et file de lettres mortes (DLQ).',
          en: 'The Redis cache (cosine threshold `0.70` on 384-d embeddings) cuts P50 latency from `1.60 s` to `47.7 ms` on repeated or paraphrased queries, paired with an idempotent webhook dispatcher featuring exponential backoff and a dead-letter queue (DLQ).',
        },
      },
    ],
    limitations: [
      {
        fr: 'Garde-fou citations structurel (non sémantique) : le domaine impose la présence de citations indexées (`CitationRequiredError` sinon), mais n’intègre pas encore une évaluation sémantique automatisée de type RAGAS ou LLM-as-a-judge.',
        en: 'Structural (not semantic) citation guardrail: the domain enforces indexed citations (`CitationRequiredError` otherwise), but does not yet run automated claim-level RAGAS or LLM-as-a-judge faithfulness scoring.',
      },
      {
        fr: 'Routeur déterministe par mots-clés : le nœud `router` classe vers `webhook_tool` sur mots-clés (`ticket`, `alert`, `webhook`, `crm`, `escalate`). C’est rapide et à 0 token, mais une question documentaire contenant un de ces mots peut être mal routée ; en production, il faudrait un classifieur dédié ou du tool-calling structuré.',
        en: 'Deterministic keyword router: the `router` node routes to `webhook_tool` via keyword matching (`ticket`, `alert`, `webhook`, `crm`, `escalate`). This is fast at 0 tokens, though documentary queries containing those words could misroute; production would use a dedicated classifier or structured tool-calling.',
      },
      {
        fr: 'Scan séquentiel du cache Redis (`O(N)`) et embeddings de hachage par défaut : l’adaptateur parcourt jusqu’à 200 clés récentes en Python ; pour passer à l’échelle, il faudrait migrer vers Redis Stack (`FT.SEARCH` HNSW) ou `pgvector` HNSW avec embeddings neuronaux (`nomic-embed-text` / `bge-small`).',
        en: 'Sequential `O(N)` Redis cache scan and default hashing embeddings: the adapter scans up to 200 recent keys in Python; scaling up requires Redis Stack (`FT.SEARCH` HNSW) or a `pgvector` HNSW index with dense neural embeddings (`nomic-embed-text` / `bge-small`).',
      },
    ],
    stack: [
      'Python 3.12',
      'FastAPI',
      'LangGraph',
      'React 19',
      'TypeScript',
      'PostgreSQL 16',
      'pgvector',
      'Redis 7',
      'Prometheus',
      'Grafana',
      'Docker Compose',
      'GitHub Actions',
      'Pytest',
      'Vitest',
      'Mypy',
      'Ruff',
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return PROJECTS[0];
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
