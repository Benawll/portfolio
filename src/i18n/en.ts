import type { Translations } from './fr';

export const en: Translations = {
  meta: {
    title: 'Benjamin PEQUIN | Junior Software, Data & AI Engineer',
    description:
      'Portfolio of Benjamin PEQUIN, Junior CS Engineer (Polytech Nantes · Umeå): Data Engineering, Full-Stack Java/Angular, Python/AWS & Applied AI.',
  },
  nav: {
    approach: 'Method',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
    cvPdf: 'Resume PDF',
    skipToContent: 'Skip to main content',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  hero: {
    eyebrow:
      'Junior Software, Data & AI Engineer · Available immediately (Western France, Paris Region & Remote France)',
    sectionCounter: 'Polytech Nantes · Umeå University',
    titleLine1: 'Data Engineering,',
    titleLine2: 'Full-Stack &',
    titleLine3: 'Applied AI.',
    subtitle:
      'Computer Science Engineering graduate from Polytech Nantes (DUT -> M.Eng. track, AI Erasmus semester in English at Umeå University, Sweden), with 14 months in industry across 4 internships: Full-Stack Java/Angular at Sopra Steria and ENGIE Digital, Python/AWS/Data at ENGIE Vianeo, and PHP/MySQL at Albearson. Seeking a first permanent (CDI) or fixed-term (CDD) role in Data Engineering, Full-Stack / Python development, or Applied AI across Western France (Nantes, Brittany), Paris Region & Remote France.',
    ctaExperience: 'View background',
    ctaProjects: 'Explore projects',
    ctaCv: 'Download Resume',
    proofs: {
      experienceTitle: '14 months in industry',
      experienceDetail: '04 internships (incl. 6-mo capstone)',
      degreeTitle: 'M.Eng. Degree (CTI)',
      degreeDetail: 'Polytech Nantes · AI Erasmus Sweden',
      stackTitle: 'Production & Quality Base',
      stackDetail: 'Full-Stack, AWS Data, CI/CD & Tests',
      availabilityTitle: 'CDI · CDD',
      availabilityDetail: 'Available immediately',
    },
  },
  approach: {
    index: '01',
    eyebrow: 'Positioning',
    title: 'Background & Method',
    col1Title: 'My trajectory',
    col1Paragraph1:
      'Trained through hands-on engineering (DUT in Computer Science at IUT de Nantes, M.Eng. degree from Polytech Nantes, and an English-taught AI exchange semester at Umeå University), I completed 14 cumulative months of industry internships. Moving from an autonomous SME build (Albearson) to Agile Scrum/SAFe teams at Sopra Steria, ENGIE Vianeo, and ENGIE Digital grounded me in production culture: business context, maintainable code, access security, and FinOps cost trade-offs.',
    col1Paragraph2:
      'What drives me every day: making architectures more reliable, cutting latency or Cloud costs, and shipping verifiable systems as a team.',
    milestones: [
      { label: 'DUT Computer Science', meta: 'IUT de Nantes · 2020-2022' },
      { label: 'Polytech Nantes (CTI)', meta: 'M.Eng. Degree · 2022-2025' },
      { label: 'AI Erasmus · Umeå', meta: 'English · NLP & AV · TOEIC 845' },
      { label: '14 months · 04 internships', meta: 'Autonomous SME & Agile Scrum/SAFe' },
    ],
    col2Title: 'Dual AI approach: Build & Govern',
    col2Subtitle:
      'Unconstrained generative AI introduces technical debt, statistical bias, and security flaws. I work across both sides.',
    pillars: [
      {
        code: '01',
        title: 'Design & integrate',
        description:
          'ML/NLP models (PyTorch, Transformers, LightGBM) and AI architectures (LangGraph, hybrid RAG, semantic cache).',
      },
      {
        code: '02',
        title: 'Frame before generating',
        description:
          'Specs, hexagonal architecture, ADRs, and security best practices defined upfront.',
      },
      {
        code: '03',
        title: 'Challenge every output',
        description:
          'Line-by-line critical review, rejection of black-box code, and scrutiny of flattering metrics.',
      },
      {
        code: '04',
        title: 'Verify & control costs',
        description:
          'Strict typing, automated tests, data contracts, real Docker benchmarks, and FinOps discipline.',
      },
    ],
  },
  experience: {
    index: '02',
    eyebrow: 'Verified background',
    title: 'Experience & Education',
    subtitle:
      'Four industry internships delivered in Agile Scrum/SAFe teams, backed by a French Engineering degree and an English-taught AI exchange semester.',
    workHeading: 'Industry Experience (Internships)',
    educationHeading: 'Education',
    academicProjectsHeading: 'Academic Projects · Umeå University',
  },
  projects: {
    index: '03',
    eyebrow: 'Personal projects',
    title: 'Data, Full-Stack & AI Case Studies',
    subtitle:
      'Two complete technical prototypes built with AI-augmented engineering: scoping, architecture, quality/security constraints, and critical audits of coding agents, executed locally on Docker and documented with their limitations (not deployed to production).',
    aiAuditLabel: 'Critical Audit: Where I Challenged AI',
    ciValidationLabel: 'CI & IaC Static Validation',
    viewCaseStudy: 'Read case study',
    viewGithub: 'GitHub',
    moreReposHint: 'Full source code and CI history available on',
    nextProject: 'Other project',
    backToProjects: 'Back to projects',
    metricsBadge: 'Local Docker & CI runs · methodology & limits detailed below',
    sections: {
      metrics: 'Measured indicators',
      gallery: 'Local runtime captures',
      problem: 'Problem & Context',
      methodology: 'My role & methodology',
      architecture: 'Architecture',
      decisions: 'Engineering decisions',
      limitations: 'Known limitations & validation',
      stack: 'Technical stack',
    },
  },
  skills: {
    index: '04',
    eyebrow: 'Skills & Practice Depth',
    title: 'Technical matrix',
    subtitle:
      'Clear separation between technologies practiced during industry internships and academic coursework, versus stacks implemented on personal projects (architecture, Docker & CI).',
    allFilter: 'All',
    proofLabel: 'Applied on',
    tiers: {
      core: {
        badge: 'Industry & Education',
        title: 'Practiced in industry & education',
        description:
          'Technologies applied hands-on during internships (Sopra Steria, ENGIE Vianeo, ENGIE Digital, Albearson) or engineering / AI Erasmus coursework.',
      },
      project: {
        badge: 'Personal projects (Docker & CI)',
        title: 'Implemented on personal projects (architecture, Docker & CI)',
        description:
          'Documented prototypes executed locally on Docker and validated in CI, outside company production.',
      },
    },
  },
  contact: {
    index: '05',
    eyebrow: 'Contact & Availability',
    title: 'Available immediately',
    subtitle:
      'Open to permanent (CDI) or fixed-term (CDD) roles in Data Engineering, Full-Stack Development (Java/Angular, Python), or Applied AI. Mobility: Western France (Nantes, Brittany), Paris Region & Remote France.',
    copyEmail: 'Copy email',
    emailCopied: 'Email copied',
    sendEmail: 'Send an email',
    downloadCv: 'Download Resume (PDF)',
    location:
      'La Chapelle-sur-Erdre · Western France (Nantes, Brittany), Paris Region & Remote France',
    contracts: 'CDI · CDD',
    footerRights:
      'Benjamin PEQUIN | Junior Software, Data & AI Engineer · Western France, Paris Region & Remote France.',
  },
  notFound: {
    code: '404',
    title: 'Page not found',
    description: 'The requested page does not exist or has been moved.',
    backHome: 'Back to home',
  },
};
