# Benjamin PEQUIN
**Ingénieur Informatique Junior — Data, Full-Stack (Java/Angular, Python) & IA Appliquée**
La Chapelle-sur-Erdre (Nantes, Paris & France) · pequinb@gmail.com · 07 67 98 88 51 · Dispo immédiate (CDI · CDD · Freelance)
[LinkedIn](https://www.linkedin.com/in/benjamin-p%C3%A9quin) · [GitHub : github.com/Benawll](https://github.com/Benawll) · [Portfolio : benjamin-pequin-portfolio.vercel.app](https://benjamin-pequin-portfolio.vercel.app)

## Profil
Ingénieur informatique diplômé de **Polytech Nantes** (Bac+5 CTI, semestre Erasmus IA en anglais à **Umeå University**), fort de **4 stages** en entreprise (Sopra Steria, ENGIE Vianeo, ENGIE Digital, Albearson) en **Data Engineering (Python/AWS)** et **Full-Stack (Java/Angular, architecture hexagonale)**. Disponible immédiatement pour un premier poste (**CDI, CDD ou freelance**) en Data, Full-Stack ou IA appliquée — **Nantes, Paris & mobilité France**.

## Expériences professionnelles (Stages)

### Sopra Steria — Développeur Full-Stack Java / Angular *(Stage PFE · 6 mois · 02/2025 – 07/2025 · Nantes)*
- Refonte du système historique **Contrix** (**France Travail**, équipe Agile Scrum ~15 pers.) en **architecture hexagonale** : modélisation de la base **Oracle DA214** (8 tables, Oracle Data Modeler), API REST **Java 17 / Quarkus** (JPA, MapStruct).
- Création du composant **PN436** (IHM **Angular / TypeScript** + **BFF Java/Quarkus**), volet **IBAN** (*AndromAides*), tests automatisés (**Cypress / Gherkin**, TU), CI/CD (**GitLab CI, Concourse, SonarQube**) et **Swagger**.

### ENGIE Vianeo — Data Engineer / Développeur Python *(Stage ingénieur · 3 mois · 05/2024 – 08/2024 · La Défense / Nantes)*
- DSI ENGIE Vianeo (équipe IT/Data ~28 pers., Scrum/SAFe) : prototypage initial sous **Databricks** puis arbitrage coût (**FinOps**) vers **AWS serverless** (**Python, Lambda, S3, EventBridge, Secrets Manager**) pour l'intégration quotidienne **SiteTracker (Salesforce/SOQL) → CDH** (**JSON → Avro**).
- Automatisation réglementaire **Qualicharge / TIRUERT** (2 Lambdas : quotidien + toutes les 6 min) et fiabilisation multi-sources (GFX, ChargeTrip, Google APIs) → **Parquet** S3, **Amazon Athena** & **Power BI**.

### Albearson — Développeur Web PHP Full-Stack *(Stage · 2 mois · 06/2023 – 07/2023 · Sucé-sur-Erdre)*
- Développement en autonomie d'un prototype de site vitrine administrable **PHP MVC / MySQL** (requêtes préparées, **JS/AJAX, DataTables, Bootstrap 4**) : back-office modulaire (**6 modules CRUD**, rôles Admin/Webmaster), 2 fronts et déploiement.

### ENGIE Digital — Développeur Full-Stack Java / Angular *(Stage DUT · 3 mois · 05/2022 – 07/2022 · Paris)*
- Hyperviseur urbain *Livin'* (équipe Projet ~10 pers. & transverse Data ~11 pers., Scrum/SAFe) : développements **Java / Spring Boot** (Clean/Hexagonal), **Angular / TypeScript**, **PostgreSQL** (Notifications) et sécurisation d'API (**SecuredQuery**).

## Formation & Projets académiques (Erasmus IA)

- **Diplôme d'Ingénieur Informatique (Bac+5, CTI)** — **Polytech Nantes** *(09/2022 – 07/2025)* · **DUT Informatique** — **IUT de Nantes** *(2020 – 2022)*
- **Semestre Erasmus en anglais — IA & Algorithmes** — **Umeå University, Suède** *(08/2024 – 01/2025)* :
  - *NLP* : classification & détection de fake news (**TF-IDF, GloVe, DistilBERT**) et analyse de sentiment (**Flan-T5**, PyTorch, Hugging Face).
  - *Autonomous Vehicles* : détection 2D/3D (**CNN, ResNet**), prédiction de trajectoires (**Transformer**) et agent RL **DQN** (TensorFlow, Gymnasium).

## Projets personnels Data, Full-Stack & IA
*Cadrage, architecture cible, exécution locale Docker et validation critique ; implémentation accélérée avec assistance d'agents IA.*

### PulseLake MLOps — Pipeline Data Engineering & ML sur télémétrie VE *(github.com/Benawll/PulseLake-MLOps)*
- Pipeline local 0 € (données synthétiques) : ingestion **Redpanda/Kafka** (100k événements, 31 504 evt/s), **PySpark Medallion** (Silver 93k, quarantaine 4,89 %), **dbt Core / DuckDB** (4 modèles, 31/31 tests), **LightGBM** (`t→t+1`, split chronologique, F1 0.719 / ROC-AUC 0.884 sous **MLflow/MinIO**), drift **Evidently AI**, **FastAPI/Prometheus**, CI **Terraform/Kubernetes**.

### AgentFlow Studio — Plateforme Full-Stack Hexagonale & RAG Hybride *(github.com/Benawll/Agentflow-studio)*
- Backend **FastAPI** (REST/SSE, architecture hexagonale) + Frontend **React 19 / TypeScript** : agent **LangGraph**, RAG hybride **PostgreSQL (`pgvector` + `tsvector` RRF, Recall@5 96 %)**, cache sémantique **Redis** mesuré en Docker live (**1,60 s → 47,7 ms** P50 face à Gemini), webhooks idempotents/DLQ, **Prometheus/Grafana**, **54 tests Pytest (94 %)** & **12 Vitest**, `mypy --strict`.

## Compétences techniques & Langues

- **Socle pratiqué en entreprise & formation :** Java 17 (Quarkus, Spring Boot, JPA, MapStruct), Angular, TypeScript, Python (ETL, Pandas, NumPy), SQL / SOQL, Oracle, PostgreSQL, MySQL, PHP (MVC, JS/AJAX), AWS (Lambda, S3, EventBridge, Athena, Secrets Manager), Databricks (prototypage), Parquet/Avro, Power BI, Architecture Hexagonale, PyTorch, Hugging Face, TensorFlow/Keras, Cypress (Gherkin), JUnit, GitLab CI, Concourse, SonarQube, Agile Scrum/SAFe.
- **Exploré sur projets personnels (Docker / CI) :** FastAPI, React 19, PostgreSQL (`pgvector`), Redis, PySpark, Redpanda/Kafka, dbt Core, DuckDB, LightGBM, MLflow, Evidently AI, LangGraph, Pytest, Vitest, Ruff, Mypy, Prometheus, Grafana, Docker Compose, GitHub Actions, notions Terraform & Kubernetes (CI).
- **Langues :** Français (natif) · Anglais professionnel (**TOEIC 845**, semestre universitaire en anglais en Suède).
