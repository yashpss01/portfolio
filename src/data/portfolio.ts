export interface AvailabilityConfig {
  /**
   * Explicitly toggle to true only when actively seeking new full-time or internship roles.
   * Defaults to false so the portfolio never falsely claims active job-seeking status.
   */
  activelyLooking: boolean;
  activeLabel: string;
  neutralLabel: string;
  timezone: string;
}

export interface ProjectCaseStudy {
  context: string;
  architecture: string[];
  contributions: string[];
  outcomes: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: "trudoc" | "verifyshield" | "altcred";
  links?: ProjectLink[];
  number: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  technologies: string[];
  keyContributions: string[];
  outcomes: string[];
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  continuation?: string;
  location: string;
  summary: string;
  highlights: string[];
  pillars: string[];
}

export interface SkillGroup {
  index: string;
  category: string;
  items: string[];
}

export interface ContactLink {
  id: "email" | "linkedin" | "github";
  label: string;
  displayValue: string;
  href: string;
  isPlaceholder: boolean;
  copyValue?: string;
}

export const portfolioData = {
  person: {
    name: "Yash Pratap Singh Solanki",
    shortName: "Yash",
    wordmark: "YASH.",
    positioning: "Software Engineer | Full-Stack Developer | AI/ML Enthusiast",
    eyebrow: "SOFTWARE ENGINEER / PUNE, INDIA",
    location: "Pune, India",
    copyrightYear: 2026,
  },

  availability: {
    activelyLooking: false,
    activeLabel: "Available for select roles",
    neutralLabel: "Pune, IN · Building & studying",
    timezone: "Asia/Kolkata",
  } satisfies AvailabilityConfig,

  navigation: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "SOFTWARE ENGINEER / PUNE, INDIA",
    headlineLines: [
      { text: "Building things", accent: false },
      { text: "for the", accent: false },
      { text: "digital world.", accent: true },
    ],
    introduction:
      "I'm Yash — a software engineer interested in building thoughtful products across full-stack engineering and applied AI.",
    primaryCta: { label: "View selected work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
  },

  projects: [
    {
      id: "trudoc",
      number: "01",
      title: "TRUDOC",
      category: "AI / Document Forensics",
      summary:
        "An AI-powered document forgery detection and forensic audit platform combining deterministic analysis engines with multimodal vision inspection.",
      role: "Full-Stack & Applied AI Engineering",
      technologies: [
        "React",
        "Vite",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Google Gemini Vision API",
        "pdfjs-dist",
      ],
      keyContributions: [
        "Contributed to migrating the platform from an early Supabase prototype to a structured PERN architecture.",
        "Helped shape core product architecture across ingestion, analysis orchestration, and reviewer workflows.",
        "Independently implemented major modules, including the document upload workflow and end-to-end AI analysis pipeline.",
        "Worked on deterministic document-analysis engines paired with Gemini-powered vision inspection.",
        "Built forensic document previews, case history, audit trails, and structured review workflows.",
      ],
      outcomes: [
        "Unified deterministic checks and multimodal AI vision analysis inside a single auditable review interface.",
        "Transitioned prototype foundations into a maintainable PostgreSQL + Express + React codebase with full case traceability.",
      ],
      caseStudy: {
        context:
          "Document verification teams need more than an opaque pass/fail score—they require inspectable visual evidence, repeatable deterministic checks, and a clear audit trail for every review decision.",
        architecture: [
          "React + Vite + TypeScript frontend rendering multi-page PDF canvases via pdfjs-dist with interactive region overlays.",
          "Node.js + Express backend orchestrating file ingestion, deterministic forensic analyzers, and Google Gemini Vision API calls.",
          "PostgreSQL relational schema modeling documents, analysis runs, region findings, case history, and reviewer audit logs.",
        ],
        contributions: [
          "Migrated prototype data access and workflows off Supabase into a dedicated PostgreSQL and Express service layer.",
          "Designed and built the document upload pipeline, analysis job flow, and structured findings presentation.",
          "Implemented deterministic document checks alongside Gemini Vision inspection so automated signals remain explainable.",
          "Engineered forensic PDF previewing, case history timelines, audit trails, and human-in-the-loop review states.",
        ],
        outcomes: [
          "Replaced fragile prototype coupling with a modular PERN architecture tailored for forensic auditability.",
          "Delivered end-to-end upload, inspection, and review workflows capable of surfacing granular anomalies in context.",
        ],
      },
    },
    {
      id: "verifyshield",
      number: "02",
      title: "VERIFYSHIELD",
      category: "Enterprise SaaS / Full-Stack Engineering",
      summary:
        "A multi-portal background verification platform spanning public web presence, client dashboards, operations consoles, and automated candidate workflows.",
      role: "Full Stack Developer Intern",
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Redis",
        "WhatsApp Integration",
      ],
      keyContributions: [
        "Led the end-to-end revamp of the public-facing corporate website.",
        "Reduced initial application loading time by 70%.",
        "Built and enhanced verification workflows across multiple enterprise portals.",
        "Independently implemented an in-house WhatsApp notification service and automated candidate reminder workflows.",
        "Developed billing and invoicing workflows alongside analytics dashboards and reporting improvements.",
        "Strengthened application security via input sanitization, secure headers, upload validation, session management, and rate limiting.",
      ],
      outcomes: [
        "70% reduction in initial application loading time across core web surfaces.",
        "Replaced manual follow-up friction with an in-house WhatsApp notification and candidate reminder service.",
        "Hardened multi-portal security posture and improved database query and reporting performance.",
      ],
      caseStudy: {
        context:
          "Enterprise background verification operates across distinct stakeholder portals—clients submitting cases, operations teams auditing records, and candidates completing submissions—where reliability, performance, and security are non-negotiable.",
        architecture: [
          "Multi-portal web architecture separating corporate marketing, client workspaces, operational verification tools, and candidate flows.",
          "In-house WhatsApp notification pipeline managing event-driven candidate alerts and scheduled reminder sequences.",
          "Security middleware layer enforcing payload sanitization, strict HTTP security headers, upload validation, session controls, and rate limiting.",
        ],
        contributions: [
          "Owned the complete redesign and engineering execution of the public-facing corporate site.",
          "Profiled rendering and payload bottlenecks to cut initial application load time by 70%.",
          "Engineered verification workflow enhancements, billing and invoicing flows, and reporting dashboards across portals.",
          "Built the in-house WhatsApp messaging and reminder service from scratch to streamline candidate turnaround.",
          "Audited and hardened endpoints, upload handling, session lifecycle, and database query performance.",
        ],
        outcomes: [
          "70% faster initial application load time.",
          "Unified billing, invoicing, reporting, and automated candidate outreach under dependable internal engineering ownership.",
        ],
      },
    },
    {
      id: "altcred",
      number: "03",
      title: "ALTCRED",
      category: "Machine Learning / Explainable AI",
      summary:
        "An explainable alternative credit-scoring platform pairing deterministic policy rules with Random Forest modeling and SHAP interpretability.",
      role: "Full-Stack & ML Systems Contributor",
      links: [
        { label: "Live demo", href: "https://alt-cred-1adk.vercel.app/" },
        { label: "Source on GitHub", href: "https://github.com/yashpss01/AltCred" },
      ],
      technologies: [
        "Next.js",
        "Node.js",
        "FastAPI",
        "scikit-learn",
        "SHAP",
        "PostgreSQL",
        "Docker",
      ],
      keyContributions: [
        "Contributed to a team-built alternative credit-scoring platform engineered for transparent underwriting decisions.",
        "Combined deterministic rule-based evaluation with Random Forest risk predictions.",
        "Applied SHAP-based explanations to surface feature-level model interpretability for every assessment.",
        "Contributed to the multi-service Dockerized architecture and technical documentation.",
      ],
      outcomes: [
        "Bridged machine learning scoring with transparent, per-feature SHAP rationales alongside explicit rule-engine checks.",
        "Maintained clean service boundaries between the Next.js interface, Node.js orchestration layer, and FastAPI inference service.",
      ],
      caseStudy: {
        context:
          "Traditional credit models often exclude thin-file applicants, while black-box ML models fail transparency expectations. AltCred was built by a collaborative team to combine structured rule evaluation with interpretable machine learning.",
        architecture: [
          "Next.js frontend presenting evaluation outcomes, risk breakdowns, and feature-level SHAP attributions.",
          "Node.js API layer coordinating requests and persisting records in PostgreSQL.",
          "FastAPI + scikit-learn ML microservice running rule checks, Random Forest inference, and SHAP explanation generation, containerized with Docker.",
        ],
        contributions: [
          "Worked across the team-built scoring pipeline integrating rule-based gates with Random Forest outputs.",
          "Implemented and integrated SHAP explanation values so each decision exposes contributing factors.",
          "Contributed to multi-service Docker composition and clear cross-service engineering documentation.",
        ],
        outcomes: [
          "Demonstrated an end-to-end explainable scoring workflow where every model prediction is accompanied by legible feature impact.",
        ],
      },
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      id: "verifyshield-intern",
      company: "VerifyShield",
      role: "Full Stack Developer Intern",
      period: "June 2026 – November 2026",
      continuation: "Followed by part-time continuation",
      location: "Enterprise SaaS / Multi-Portal Platform",
      summary:
        "Owned production features across VerifyShield's public web platform and internal verification portals—balancing product judgment, frontend performance, backend reliability, and application security.",
      highlights: [
        "Led the end-to-end revamp of the public-facing corporate website and reduced initial application loading time by 70%.",
        "Built and evolved verification workflows, dashboards, reporting views, and billing & invoicing pipelines across multiple portals.",
        "Independently architected and shipped an in-house WhatsApp notification service with automated candidate reminder workflows.",
        "Hardened platform security through input sanitization, secure headers, upload validation, session management, and rate limiting while optimizing database performance.",
      ],
      pillars: [
        "End-to-End Ownership",
        "Cross-Functional Collaboration",
        "Product & UX Execution",
        "Performance & Security",
      ],
    },
  ] satisfies ExperienceItem[],

  about: {
    paragraphs: [
      "I'm a Computer Science undergraduate focused on building products that solve real problems.",
      "My experience spans frontend engineering, backend systems, enterprise SaaS and AI-driven applications. I enjoy understanding the problem behind a feature just as much as implementing the solution.",
      "I care about clean interfaces, reliable systems and the details that make software genuinely useful.",
    ],
    education: {
      degree: "B.Tech Computer Science (AI/ML)",
      institution: "Newton School of Technology, ADYPU",
      location: "Pune, India",
      period: "2024 – 2028",
      cgpa: "9.04 / 10",
    },
  },

  toolkit: [
    {
      index: "01",
      category: "Languages",
      items: ["TypeScript", "JavaScript", "Python", "SQL"],
    },
    {
      index: "02",
      category: "Frontend",
      items: ["React", "Next.js", "Vite", "Tailwind CSS", "Framer Motion", "pdfjs-dist"],
    },
    {
      index: "03",
      category: "Backend",
      items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Session & Rate-Limit Security"],
    },
    {
      index: "04",
      category: "Databases",
      items: ["PostgreSQL", "MongoDB", "Prisma", "TypeORM", "Redis"],
    },
    {
      index: "05",
      category: "AI / ML",
      items: ["Google Gemini API", "Generative AI", "scikit-learn", "SHAP", "Explainable AI"],
    },
    {
      index: "06",
      category: "Tools & Infrastructure",
      items: ["Docker", "Git", "GitHub", "Multi-Service Architecture"],
    },
  ] satisfies SkillGroup[],

  recognition: {
    title: "Letter of Recommendation",
    issuer: "VerifyShield",
    subtitle: "Formal recognition following Full Stack Developer Internship",
    description:
      "Recommends my work on VerifyShield's corporate website and its SaaS background verification platform, spanning frontend and backend development, third-party API integrations, and coordination with external technology vendors.",
    signatory: "Tanishq Pradhan, Lead – Customer Success",
    date: "08 December 2026",
    pdfHref: "/documents/verifyshield-lor.pdf",
  },

  contact: {
    headline: "Have something interesting in mind?",
    supporting:
      "I'm always interested in good problems, thoughtful products and interesting people to build with.",
    links: [
      {
        id: "email",
        label: "Email",
        displayValue: "yashpratap0143@gmail.com",
        href: "mailto:yashpratap0143@gmail.com",
        copyValue: "yashpratap0143@gmail.com",
        isPlaceholder: false,
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        displayValue: "in/yash-pratap-singh-solanki",
        href: "https://www.linkedin.com/in/yash-pratap-singh-solanki-49594131b/",
        isPlaceholder: false,
      },
      {
        id: "github",
        label: "GitHub",
        displayValue: "github.com/yashpss01",
        href: "https://github.com/yashpss01",
        isPlaceholder: false,
      },
    ] satisfies ContactLink[],
  },
} as const;
