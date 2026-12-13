/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface AvailabilityConfig {
  /**
   * Explicitly toggle to true only when actively seeking new roles.
   * Defaults to false so the portfolio never falsely claims active job-seeking status.
   */
  activelyLooking: boolean;
  activeLabel: string;
  neutralLabel: string;
  timezone: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface CaseStudy {
  /** When the work happened. */
  period: string;
  /** Where / for whom it was built. */
  context: string;
  /** Who built it. */
  team: string;
  problem: string[];
  /** Work I owned end-to-end. */
  owned: string[];
  /** Work I contributed to alongside others. */
  contributed: string[];
  architecture: { layer: string; tech: string; detail: string }[];
  flow: { step: string; detail: string }[];
  decisions: { title: string; detail: string }[];
  outcomes: string[];
  /** Optional authorship / disclosure note shown prominently. */
  note?: string;
}

export interface ProjectItem {
  id: "trudoc" | "verifyshield" | "altcred";
  number: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  /** Short authorship line shown under the role (e.g. for team projects). */
  credit?: string;
  technologies: string[];
  keyContributions: string[];
  outcomes: string[];
  links?: ProjectLink[];
  /** Disclosure shown on the interface illustration. */
  visualNote: string;
  caseStudy: CaseStudy;
}

export interface ExperienceRole {
  title: string;
  type: string;
  period: string;
  current?: boolean;
}

export interface ExperienceHighlight {
  area: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  legalName: string;
  location: string;
  period: string;
  roles: ExperienceRole[];
  summary: string;
  highlights: ExperienceHighlight[];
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

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */

const projects: ProjectItem[] = [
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
    visualNote: "Illustrative interface — synthetic sample data.",
    caseStudy: {
      period: "2026",
      context: "Built at VerifyShield",
      team: "Product & engineering team at VerifyShield",
      problem: [
        "Background verification depends on documents — payslips, offer letters, certificates — that are easy to edit and hard to check by eye at volume.",
        "Reviewers need more than an opaque pass/fail score. They need to see where a document looks wrong, why it was flagged, and a record of who decided what.",
      ],
      owned: [
        "Document upload workflow — from file intake through storage and analysis kick-off.",
        "End-to-end AI analysis pipeline connecting the backend to Gemini Vision.",
        "Forensic document previews rendered with pdfjs-dist, with flagged regions shown in context.",
        "Case history, audit trails and the reviewer workflow.",
      ],
      contributed: [
        "Migration from the Supabase prototype to a PERN (PostgreSQL, Express, React, Node.js) architecture.",
        "Overall product architecture, including the approach of pairing deterministic engines with AI vision.",
        "Deterministic document-analysis engines.",
      ],
      architecture: [
        {
          layer: "Interface",
          tech: "React · Vite · TypeScript · pdfjs-dist",
          detail:
            "Upload flow, case list, and a forensic preview that renders PDF pages and overlays flagged regions next to their findings.",
        },
        {
          layer: "Application API",
          tech: "Node.js · Express",
          detail:
            "Accepts uploads, orchestrates analysis runs, and exposes case, finding and audit endpoints to the interface.",
        },
        {
          layer: "Analysis",
          tech: "Deterministic engines · Google Gemini Vision API",
          detail:
            "Rule-based engines inspect the file itself; Gemini Vision inspects rendered pages. Both produce findings in a common shape.",
        },
        {
          layer: "Data",
          tech: "PostgreSQL",
          detail:
            "Relational model for documents, analysis runs, findings, case history and reviewer audit events.",
        },
      ],
      flow: [
        { step: "Upload", detail: "A reviewer uploads a document into a case." },
        { step: "Deterministic checks", detail: "Rule-based engines analyse the file." },
        { step: "Vision analysis", detail: "Rendered pages are inspected with Gemini Vision." },
        { step: "Findings", detail: "Results are merged and pinned to page regions." },
        { step: "Review", detail: "A human reviews, decides, and every step is logged." },
      ],
      decisions: [
        {
          title: "Move off the prototype stack",
          detail:
            "The Supabase prototype proved the idea. Moving to Express and PostgreSQL gave the team direct control over the analysis pipeline and the audit data model.",
        },
        {
          title: "Deterministic engines alongside AI",
          detail:
            "Pairing rule-based checks with Gemini Vision means findings are not driven by a single model, and each signal can be traced to where it came from.",
        },
        {
          title: "Evidence in context",
          detail:
            "Findings are shown on the rendered page rather than in a separate report, so a reviewer can see exactly what was flagged before deciding.",
        },
        {
          title: "Humans make the call",
          detail:
            "The system flags; reviewers decide. Case history and audit trails keep a record of every decision.",
        },
      ],
      outcomes: [
        "A working upload → analysis → review workflow on a maintainable PERN codebase.",
        "Deterministic and AI vision findings presented together in one auditable review interface.",
        "When shaping the product approach, the targets were roughly 70% lower projected cost and 50% shorter development time. These are planning projections, not measured results.",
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
    role: "Full Stack Developer · Intern → Part-time",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "WhatsApp API",
    ],
    keyContributions: [
      "Architected and shipped the corporate web revamp alongside a 70% reduction in initial application load time.",
      "Built the Customer Success Dashboard end-to-end and engineered verification, reporting, billing, and invoicing workflows across portals.",
      "Engineered an in-house WhatsApp notification service and candidate reminder pipeline without relying on third-party BSPs.",
      "Hardened multi-portal security through input sanitization, secure HTTP headers, upload validation, session controls, rate limiting, and query tuning.",
    ],
    outcomes: [
      "70% faster initial application loading across core web surfaces.",
      "Multi-portal visibility unifying client summaries, operations queues, billing, and automated candidate outreach.",
    ],
    visualNote:
      "Illustrative interface — summarises shipped work, not a production screenshot.",
    caseStudy: {
      period: "June 2026 – Present",
      context: "VerifyShield Pvt. Ltd., Hyderabad",
      team: "VerifyShield technology team",
      problem: [
        "Background verification runs across several audiences at once: prospective clients on the public site, client teams tracking cases, operations staff processing them, and candidates who need to submit documents on time.",
        "The public website was a legacy interface that loaded slowly and didn't reflect the product. Candidate follow-ups — especially for blue-collar workforce verification — slowed turnaround.",
      ],
      owned: [
        "End-to-end revamp of the public-facing website — product presentation, UI/UX, architecture and frontend.",
        "Performance work that cut initial application load time by 70%.",
        "User flows and frontend for the Operations Dashboard.",
        "The Customer Success Dashboard, built end-to-end.",
        "An in-house WhatsApp API integration with candidate reminder workflows.",
      ],
      contributed: [
        "3+ verification workflows across the enterprise platform.",
        "Billing and invoicing workflows.",
        "Security hardening, reporting improvements and database performance.",
        "API integrations and coordination with external technology vendors.",
      ],
      architecture: [
        {
          layer: "Public website",
          tech: "React · Next.js · TypeScript",
          detail:
            "Rebuilt corporate site presenting the platform as a modern AI SaaS product, optimised for first load.",
        },
        {
          layer: "Portals & dashboards",
          tech: "React · TypeScript",
          detail:
            "Client, operations and customer success views over verification cases, reporting, billing and invoicing.",
        },
        {
          layer: "Services",
          tech: "Node.js · Express.js · WhatsApp API",
          detail:
            "Verification workflow logic, billing, and the in-house WhatsApp notification and reminder service.",
        },
        {
          layer: "Data & security",
          tech: "PostgreSQL · Redis",
          detail:
            "Case and reporting data, with sanitization, secure headers, upload validation, session management and rate limiting in front.",
        },
      ],
      flow: [
        { step: "Case created", detail: "A client starts a verification." },
        { step: "Candidate notified", detail: "WhatsApp message sent in-house." },
        { step: "Reminders", detail: "Automated follow-ups until documents arrive." },
        { step: "Verification", detail: "Operations works the case through its workflow." },
        { step: "Reporting & billing", detail: "Dashboards, reports and invoices update." },
      ],
      decisions: [
        {
          title: "Treat performance as a product feature",
          detail:
            "The 70% faster initial load came from a set of specific changes: converting the logo to SVG, disabling production source maps, lazy loading, precompiling heavy UI libraries, and self-hosting external fonts and dependencies.",
        },
        {
          title: "Build WhatsApp in-house",
          detail:
            "Instead of going through a third-party WhatsApp API solution partner, the integration was built in-house — aiming for lower integration cost and faster turnaround for blue-collar workforce verification.",
        },
        {
          title: "One view per stakeholder",
          detail:
            "The Customer Success Dashboard brings client-level summaries and operational insights into one place, instead of stakeholders piecing them together from operational screens.",
        },
        {
          title: "Harden the edges",
          detail:
            "Because the platform handles sensitive documents, input sanitization, secure headers, upload validation, session management and rate limiting were added across the portals.",
        },
      ],
      outcomes: [
        "Initial application loading time reduced by 70%.",
        "A rebuilt public website that presents VerifyShield as a modern AI SaaS product.",
        "Candidate notifications and reminders running on an in-house WhatsApp integration.",
        "An end-to-end Customer Success Dashboard, plus an Operations Dashboard with redesigned user flows.",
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
    role: "Contributor · Full-Stack & ML",
    credit: "Team project · original repository by Archisman-NC",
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
      "Contributed to a team-built alternative credit-scoring platform; the original repository is owned by Archisman-NC.",
      "Worked on combining rule-based evaluation with Random Forest predictions for credit-risk assessment.",
      "Worked with SHAP-based explanations to make model predictions more interpretable.",
      "Contributed to the multi-service architecture and its documentation.",
    ],
    outcomes: [
      "An end-to-end scoring flow where each prediction comes with feature-level SHAP explanations.",
      "Clear service boundaries between the Next.js interface, Node.js API and FastAPI inference service.",
    ],
    links: [
      { label: "Live demo", href: "https://alt-cred-1adk.vercel.app/" },
      {
        label: "Original repository",
        href: "https://github.com/Archisman-NC/AltCred",
      },
      {
        label: "My commits",
        href: "https://github.com/Archisman-NC/AltCred/commits?author=yashpss01",
      },
    ],
    visualNote: "Illustrative interface — synthetic sample cases.",
    caseStudy: {
      period: "September 2025",
      context: "Team project",
      team: "Built with a team; repository owned by Archisman-NC",
      note:
        "AltCred is a team project. The original repository belongs to Archisman-NC, and this page describes the project as a whole along with the parts I contributed to. My individual commits are linked above.",
      problem: [
        "Traditional credit scoring leans on bureau history, which leaves thin-file applicants underserved.",
        "Machine-learning models can use alternative signals, but lenders and applicants need to understand why a decision was made.",
      ],
      owned: [],
      contributed: [
        "Combining rule-based evaluation with a Random Forest model for credit-risk assessment.",
        "SHAP-based explanations that make model predictions interpretable.",
        "The multi-service architecture spanning web app, backend APIs and ML inference.",
        "Project documentation, including the fallback and monitoring design.",
      ],
      architecture: [
        {
          layer: "Web application",
          tech: "Next.js",
          detail: "Shows scoring outcomes alongside feature-level explanations.",
        },
        {
          layer: "Backend API",
          tech: "Node.js · PostgreSQL",
          detail: "Coordinates requests between the interface and the ML service and stores records.",
        },
        {
          layer: "ML inference",
          tech: "FastAPI · scikit-learn · SHAP",
          detail: "Runs rule checks, Random Forest prediction and SHAP explanation generation.",
        },
        {
          layer: "Runtime",
          tech: "Docker",
          detail: "Services run as containers, with fallback and monitoring documented in the design.",
        },
      ],
      flow: [
        { step: "Applicant data", detail: "Alternative financial signals come in." },
        { step: "Rule evaluation", detail: "Explicit policy rules run first." },
        { step: "Model prediction", detail: "A Random Forest estimates credit risk." },
        { step: "Explanation", detail: "SHAP attributes the prediction to features." },
        { step: "Decision view", detail: "Result and reasons are shown together." },
      ],
      decisions: [
        {
          title: "Rules and model together",
          detail:
            "Rule-based evaluation keeps explicit policy checks visible, while the Random Forest captures patterns rules would miss.",
        },
        {
          title: "Explain every prediction",
          detail:
            "SHAP values attach feature-level reasons to each score, so a decision can be understood rather than just accepted.",
        },
        {
          title: "Separate the ML service",
          detail:
            "Running inference in its own FastAPI service keeps Python ML code apart from the web stack and lets each part evolve independently.",
        },
      ],
      outcomes: [
        "A working demo of explainable alternative credit scoring.",
        "Each prediction paired with feature-level SHAP explanations.",
      ],
    },
  },
];

/* ------------------------------------------------------------------ */
/*  Experience                                                         */
/* ------------------------------------------------------------------ */

const experience: ExperienceItem[] = [
  {
    id: "verifyshield",
    company: "VerifyShield",
    legalName: "Verify Shield Pvt. Ltd.",
    location: "Hyderabad, India",
    period: "June 2026 – Present",
    roles: [
      {
        title: "Full Stack Developer",
        type: "Part-time",
        period: "1 December 2026 – Present",
        current: true,
      },
      {
        title: "Full Stack Developer Intern",
        type: "Internship",
        period: "June 2026 – November 2026",
      },
    ],
    summary:
      "Joined VerifyShield's Technology Team as a Full Stack Developer Intern (June–November 2026) and continued part-time from 1 December 2026 — spanning product architecture, UI/UX, full-stack engineering, performance optimization, and external vendor integrations.",
    highlights: [
      {
        area: "TruDoc Product Architecture",
        detail:
          "Architected the TruDoc document-forensics product approach — evaluating technical architecture and implementation trade-offs around planning targets of 70% lower projected costs and 50% shorter development time — and helped migrate it from prototype to a structured PERN stack.",
      },
      {
        area: "In-House WhatsApp Integration (Blue-Collar TAT)",
        detail:
          "Built an in-house WhatsApp API integration without third-party WhatsApp API solution partners, targeting lower integration costs and reduced turnaround time (TAT) for blue-collar workforce verification workflows.",
      },
      {
        area: "Frontend Performance Engineering",
        detail:
          "Reduced initial application loading time by 70% through SVG logo conversion, disabling production source maps, lazy loading, precompiling heavy UI libraries, and self-hosting external fonts and dependencies.",
      },
      {
        area: "Operations & Customer Success Dashboards",
        detail:
          "Owned user-flow design and frontend implementation for the Operations Dashboard, independently built an end-to-end Customer Success Dashboard for consolidated client-level summaries and operational insights, and translated operational requirements into 3+ verification workflows.",
      },
      {
        area: "Public Website Modernization",
        detail:
          "Led the end-to-end revamp of the public-facing corporate website, transforming a legacy interface into a modern AI SaaS experience with ownership spanning product presentation, UI/UX, architecture, and frontend implementation.",
      },
      {
        area: "Third-Party APIs, Vendor Coordination & Security",
        detail:
          "Integrated third-party APIs and coordinated technical requirements and implementation with external technology vendors, while shipping billing workflows and strengthening platform security across portals.",
      },
    ],
    pillars: [
      "End-to-End Ownership",
      "Cross-Functional Collaboration",
      "Product & UX Execution",
      "Performance & Security",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Site content                                                       */
/* ------------------------------------------------------------------ */

const skills: SkillGroup[] = [
  { index: "01", category: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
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
];

const contactLinks: ContactLink[] = [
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
];

const availability: AvailabilityConfig = {
  activelyLooking: false,
  activeLabel: "Available for select roles",
  neutralLabel: "Pune, IN · Building & studying",
  timezone: "Asia/Kolkata",
};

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

  availability,

  navigation: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "SOFTWARE ENGINEER / PUNE, INDIA",
    introduction:
      "I'm Yash — a software engineer interested in building thoughtful products across full-stack engineering and applied AI.",
    primaryCta: { label: "View selected work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
  },

  projects,
  experience,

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

  toolkit: skills,

  recognition: {
    title: "Letter of Recommendation",
    issuer: "VerifyShield",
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
    links: contactLinks,
  },
};

export function getProject(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.id === slug);
}
