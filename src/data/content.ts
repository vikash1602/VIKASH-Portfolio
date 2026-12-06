/* ===========================================================================
   CONTENT — the single file to edit.
   All text, links and dates on the site live here. Components never hard-code
   copy. Anything still missing from Vikash is `null`: hidden in production
   builds, rendered as a visible TODO chip during `npm run dev`.
   The `openItems` list at the bottom mirrors what still needs to be provided.
   ======================================================================== */

export const site = {
  name: 'Vikash G',
  logo: 'VIKASH.exe',
  role: 'Full Stack Developer',
  email: 'vikashvnb2005@gmail.com',
  github: {
    user: 'vikash1602',
    url: 'https://github.com/vikash1602',
  },
  linkedin: 'https://www.linkedin.com/in/vikash-g-5b83b4273',
  resumePdf: '/G_VIKASH_RESUME.pdf',
  // Replace after the first deploy, or override at build time with SITE_URL.
  siteUrl: 'https://vikash-portfolio.vercel.app',
};

export const nav = [
  { label: '/ABOUT', href: '#about' },
  { label: '/SKILLS', href: '#skills' },
  { label: '/LOGS', href: '#experience' },
  { label: '/CERTS', href: '#certifications' },
  { label: '/WORK', href: '#projects' },
];

/* ===========================================================================
   CERTIFICATIONS_VERIFIED — five verified credentials, achievements and
   research records. Single source of truth for the dedicated section and the
   Career Journey summary card.
   - certificateFile: local PDF under /certificates (public portfolio content)
   - documentUrl: verified public document URL (used for VIEW when no local PDF)
   - verificationUrl: independent official verification destination
   ======================================================================== */
export const certifications = {
  heading: 'CERTIFICATIONS',
  headingAccent: '_VERIFIED',
  subtitle: 'Credentials you can inspect. Achievements you can verify.',
  items: [
    {
      id: 'aws-academy',
      title: 'AWS Academy Graduate — Cloud Architecting',
      issuer: 'AWS Academy',
      category: 'Cloud Computing Certification',
      certificateFile: '/certificates/aws-academy-cloud-architecting.pdf',
      documentUrl: null as string | null,
      verificationUrl: 'https://www.credly.com/go/yYgZ177c',
      credentialId: null as string | null,
      documentLabel: 'VIEW CERTIFICATE',
      verifyLabel: 'VERIFY',
    },
    {
      id: 'irjcs-publication',
      title: 'IRJCS — Optimized Haar Cascade Algorithm through Parameter Fine-Tuning for Accurate Face Detection',
      issuer: 'International Research Journal of Computer Science (IRJCS)',
      category: 'Research Publication & Achievement',
      certificateFile: '/certificates/irjcs-research-paper.pdf',
      documentUrl: null as string | null,
      verificationUrl: 'https://doi.org/10.26562/irjcs.2025.v1209.09',
      credentialId: 'IRJCS/RS/Vol.12/Issue09/NVCS10088',
      documentLabel: 'VIEW PAPER',
      verifyLabel: 'VERIFY PUBLICATION',
      note: 'Second Prize Winner · Vol. 12, Issue 09, pages 441–448 · open-access publication.',
    },
    {
      id: 'harvard-cs50p',
      title: "CS50P — Harvard's Introduction to Programming with Python",
      issuer: 'Harvard University',
      category: 'Programming Certification',
      certificateFile: '/certificates/harvard-cs50p.pdf',
      documentUrl: null as string | null,
      verificationUrl: 'https://cs50.harvard.edu/certificates/5061aeba-6582-4e33-b647-fdea00962506',
      credentialId: null as string | null,
      documentLabel: 'VIEW CERTIFICATE',
      verifyLabel: 'VERIFY',
    },
    {
      id: 'tata-data-visualisation',
      title: 'Data Visualisation: Empowering Business with Effective Insights',
      issuer: 'Tata — Forage Job Simulation',
      category: 'Professional Job Simulation',
      certificateFile: '/certificates/tata-data-visualisation.pdf',
      documentUrl: 'https://drive.google.com/file/d/1Miwo_rPp3-CIbbZgPf8pBoErGTV400x6/view?usp=sharing',
      // Owner-designated verification destination (the certificate carries its
      // enrolment + user verification codes on the document itself).
      verificationUrl: 'https://drive.google.com/file/d/1Miwo_rPp3-CIbbZgPf8pBoErGTV400x6/view?usp=sharing',
      credentialId: null as string | null,
      documentLabel: 'VIEW CERTIFICATE',
      verifyLabel: 'VERIFY',
    },
    {
      id: 'ibm-z-day',
      title: 'IBM Z Day 2025 — AI & Data',
      issuer: 'IBM',
      category: 'Technology Event Credential',
      certificateFile: '/certificates/ibm-z-day-2025-ai-data.pdf',
      documentUrl: null as string | null,
      verificationUrl: 'https://www.credly.com/go/B9vtIY73',
      credentialId: null as string | null,
      documentLabel: 'VIEW CERTIFICATE',
      verifyLabel: 'VERIFY',
    },
  ],
};

export const hero = {
  statusChip: 'SYSTEM STATUS: ONLINE',
  titleLine1: 'FULL STACK',
  titleLine2: 'DEVELOPER',
  tagline: 'I build web apps and ML systems that explain themselves.',
  taglineBold: 'React • Django • Python • AWS',
  ghostWord: 'VIKASH',
  buttons: {
    projects: { label: 'VIEW PROJECTS', href: '#projects' },
    cv: { label: 'DOWNLOAD CV', href: site.resumePdf },
  },
};

export const marquee = [
  'FULL STACK DEVELOPMENT',
  'REACT',
  'DJANGO',
  'MACHINE LEARNING',
  'EXPLAINABLE AI',
  'AWS',
];

export const about = {
  heading: 'WHO AM I?',
  portrait: '/images/portrait.webp',
  portraitTag: 'VIKASH.JPG',
  paragraph:
    'I am Vikash G, a Full Stack Developer and Computer Science Engineering graduate. I build scalable, responsive web applications and bring machine learning into practical projects. I work with React, Django, Python, JavaScript and SQL, and I care about reliable backend systems, explainable models and accessible interfaces.',
  highlightWord: 'explainable',
  pullLines: [
    'Full-stack web apps with React, Django and Python.',
    'QueueWise: real-time appointments and queue management with PostgreSQL and WebSockets.',
    'Machine learning with explainable AI (SHAP).',
    'Published researcher: IRJCS, Vol. 12, Issue 09 (2025).',
    'AWS Academy Graduate, Cloud Architecting (2025).',
  ],
   location: 'Bangalore' as string | null,
   status: 'Available' as string | null,
};

export const skills = {
  headingWhite: 'TECH',
  headingAccent: '_STACK',
  headingAccentColor: 'green',
  systemLabel: '/// SYSTEM_OPTIMIZED',
  tiles: [
    { category: 'LANGUAGE', name: 'Python' },
    { category: 'LANGUAGE', name: 'JavaScript' },
    { category: 'LANGUAGE', name: 'SQL' },
    { category: 'LANGUAGE', name: 'TypeScript' },
    { category: 'CORE', name: 'HTML5' },
    { category: 'STYLING', name: 'CSS3' },
    { category: 'LIBRARY', name: 'React' },
    { category: 'FRAMEWORK', name: 'Django' },
    { category: 'FRAMEWORK', name: 'Django REST Framework' },
    { category: 'FRAMEWORK', name: 'Flask' },
    { category: 'API', name: 'REST APIs' },
    { category: 'REAL-TIME', name: 'WebSockets' },
    { category: 'VISION', name: 'OpenCV' },
    { category: 'ML', name: 'TensorFlow' },
    { category: 'ML', name: 'Scikit-learn' },
    { category: 'XAI', name: 'SHAP' },
    { category: 'TESTING', name: 'Pytest' },
    { category: 'DATABASE', name: 'PostgreSQL' },
    { category: 'DATABASE', name: 'MySQL' },
    { category: 'CLOUD', name: 'AWS' },
    { category: 'OPS', name: 'GitHub' },
    { category: 'ANALYTICS', name: 'Power BI' },
    { category: 'ANALYTICS', name: 'Excel' },
    { category: 'TOOL', name: 'VS Code' },
    { category: 'TOOL', name: 'CLI' },
  ],
};

export const experience = {
  headingWhite: 'CAREER',
  headingAccent: '_JOURNEY',
  education: {
    date: '2022 - JUNE 2026',
    title: 'Bachelor of Engineering (B.E.) in Computer Science Engineering',
    org: 'Er. Perumal Manimekalai College of Engineering',
    cgpa: 'Final CGPA: 8.65 / 10.0',
    coursework:
      'Relevant coursework: Data Structures & Algorithms, Database Management Systems, Web Technologies, Software Engineering, Machine Learning, Computer Networks',
  },
  internship: {
    date: 'JUNE 2025 - AUGUST 2025',
    title: 'Full Stack Development Intern (Summer Internship)',
    org: 'QSpiders, Bengaluru, India',
    bullets: [
      'Engineered a full-stack weather forecasting web application using Python, Flask, HTML, CSS, JavaScript, and integrating OpenWeatherMap API to deliver real-time weather data.',
      'Implemented comprehensive error handling, input validation, reducing runtime errors by 30% improving application stability for end users and reducing API processing time by 18%.',
      'Collaborated with 3 interns using GitHub workflows (feature branching, pull requests, code reviews), resolving 12+ merge conflicts while maintaining zero production bugs.',
      'Delivered 5 technical presentations documenting development progress, API design patterns, and system architecture across project milestones.',
      'Incorporated mentor feedback to refactor 200+ lines of code and enhance design quality, improving code maintainability and overall application reliability.',
    ],
  },
  certifications: {
    date: '2023 - 2025',
    title: 'Certifications & Achievements',
    org: 'Various',
    // Compact chronology — full credentials with document + verification
    // actions live in the dedicated CERTIFICATIONS_VERIFIED section.
    items: [
      {
        title: 'AWS Academy Graduate — Cloud Architecting',
        detail: '60-hour AWS Academy training badge.',
        url: null as string | null,
      },
      {
        title: 'IRJCS research publication — 2nd Prize Winner',
        detail: 'Optimized Haar Cascade face-detection research, Vol. 12, Issue 09.',
        url: null as string | null,
      },
      {
        title: "CS50P — Harvard's Introduction to Programming with Python",
        detail: 'Nine problem sets and a final project.',
        url: null as string | null,
      },
      {
        title: 'Tata Data Visualization — Forage Job Simulation',
        detail: 'Retail data analytics and executive dashboard design.',
        url: null as string | null,
      },
    ],
  },
};

export const codingStats = {
  headingWhite: 'CODING',
  headingAccent: '_STATS',
  // Snapshot is generated at build time by scripts/fetch-github.mjs.
  // A LeetCode card is only rendered when a username is provided below.
  leetcodeUser: null as string | null,
};

export const projects = {
  heading: 'SELECTED WORKS',
  viewAll: {
    label: 'VIEW ALL REPOS ON GITHUB',
    href: 'https://github.com/vikash1602?tab=repositories',
  },
  items: [
    {
      id: 'queuewise',
      title: 'QueueWise: Real-Time Queue & Appointment Management Platform',
      tags: ['React', 'TypeScript', 'Django REST Framework', 'PostgreSQL', 'WebSockets'],
      description:
        'Designed and developed a full-stack, multi-tenant queue management platform for clinics and service businesses, supporting appointment booking and walk-in queue management with Admin, Staff, and Customer roles. Implemented real-time queue tracking using WebSockets, automated token allocation, and server-side state transitions to ensure accurate queue updates and seamless operations. Ensured data consistency under concurrent requests using PostgreSQL partial unique indexes and row-level locking to prevent double-booking and duplicate token allocation. Developed a dynamic waiting-time estimator using rolling median calculations from completed services, along with database-driven analytics and immutable audit logs. Implemented role-based access control, responsive dashboards, and automated notifications; validated system reliability with 95 automated tests and deployed the application on Render.',
      image: '/images/projects/queuewise.webp',
      imageAlt:
        'QueueWise application landing page: real-time queue and appointment management with customer, staff and admin roles.',
      imagePosition: 'center',
      repo: 'https://github.com/vikash1602/QueueWise',
      demo: 'https://queuewise-mca1.onrender.com/',
    },
    {
      id: 'easw',
      title: 'EASW: Evidence-Based RAG Evaluation & Enterprise AI Solution Workbench',
      tags: ['Python 3.12', 'FastAPI', 'React 18', 'TypeScript', 'ChromaDB', 'Ollama'],
      description:
        'Designed and developed a local-first, full-stack platform for evaluating LLM and RAG configurations with deterministic metrics and generating traceable, evidence-linked enterprise AI solution proposals. Implemented the complete retrieval pipeline — PDF/TXT/Markdown ingestion, deterministic chunking, MiniLM embeddings and ChromaDB vector search — with grounded generation that cites retrieved references and refuses when evidence is insufficient. Built a versioned evaluation framework (metric v4.0.0) with claim-level citation support, groundedness and refusal metrics, explicit per-metric denominators, retrieval-eligibility gating for unanswerable questions, and immutable experiment snapshots; validated evaluation quality through a five-experiment Northstar series that exposed and fixed grading defects. Enforced provenance by structurally segregating synthetic test runs from real model results, and secured the application with scrypt-hashed passwords, server-side sessions, role-based access control, rate limiting and verified SHA-256-manifest backups. Runs on CPU-only hardware with a local Ollama model (Qwen 3.5 9B); a separate read-only public demonstration presents curated datasets, recorded retrievals and verified experiment results.',
      image: '/images/projects/easw.webp',
      imageAlt:
        'Enterprise AI Solution Workbench dashboard showing its AI Engineering Research Studio, RAG pipeline workflow, evaluation lab and document-management modules.',
      imagePosition: 'center',
      repo: 'https://github.com/vikash1602/enterprise-ai-solution-workbench',
      repoLabel: 'GITHUB SOURCE',
      demo: 'https://enterprise-ai-solution-workbench.vercel.app',
      demoLabel: 'LIVE DEMO',
      caseStudy: '/work/easw/', // internal case study built from the project's real documentation
    },
    {
      id: 'foodbridge',
      title: 'FOODBRIDGE: Real-Time Surplus Food Rescue & Delivery Platform',
      tags: ['React', 'TypeScript', 'Django REST Framework', 'PostgreSQL', 'Server-Sent Events', 'Leaflet', 'Tailwind CSS', 'Playwright'],
      description:
        'Designed and developed a full-stack, location-based food rescue platform connecting restaurants, hostels and caterers with nearby volunteers and NGOs, supporting Donor, Volunteer, and Admin roles. Implemented live rescue feeds using Server-Sent Events with automatic polling fallback, a race-free claiming flow secured by PostgreSQL row-level locking (SELECT ... FOR UPDATE) and partial unique indexes so exactly one volunteer wins out of any number of simultaneous claims — validated by a 50-thread concurrency test. Built a query-time escalation engine that widens the alert radius from 3 to 12 km as food waits, a kitchen-timer UI with countdown dials, and 4-digit pickup-code verification with photo proof on delivery. Added a trust-score engine with badges, OTP email login backed by a durable PostgreSQL delivery outbox with retry, HMAC-protected cron endpoints, location privacy fuzzing, and a Cloudflare-safe Resend email integration. Shipped an impact dashboard with animated charts, a leaderboard, an admin console, an EN/Tamil toggle, and a custom Kitchen Ledger design system — validated by 127 backend tests and 48 Playwright browser tests across mobile, tablet and desktop.',
      image: '/images/projects/foodbridge.webp',
      imageAlt:
        'FoodBridge surplus food rescue platform landing page showing restaurant donations, volunteer delivery actions and the food freshness countdown interface.',
      imagePosition: 'center',
      repo: 'https://github.com/vikash1602/FoodBridge',
      caseStudy: '/work/foodbridge/', // live — content supplied by the FoodBridge repo
      repoLabel: 'SOURCE CODE',
      caseStudyLabel: 'CASE STUDY',
    },
    {
      id: 'cardioxai',
      title: 'CardioXAI: Explainable AI for Cardiovascular Disease Prediction',
      tags: ['Python', 'Machine Learning', 'Explainable AI', 'SHAP', 'HTML5', 'CSS3', 'JavaScript'],
      description:
        'Developed a web-based cardiovascular risk prediction platform that combines machine-learning inference with explainable AI to make prediction results easier to interpret. Built an interactive workflow for entering cardiovascular risk factors and presenting model-generated predictions through a responsive dashboard. Integrated SHAP-based feature-contribution visualizations to highlight the factors influencing individual predictions, helping users understand the reasoning behind the model output instead of receiving only a risk label. Connected Python-based machine-learning components with a responsive HTML5, CSS3 and JavaScript interface, with emphasis on clear result presentation and model interpretability. The project demonstrates how explainable machine learning can make predictive systems more transparent and easier to inspect — a portfolio machine-learning project, not a clinically validated diagnostic tool.',
      image: '/images/projects/cardioxai.webp',
      imageAlt:
        'CardioXAI dashboard showing risk analytics, patient metrics and SHAP explainability analysis of feature contributions.',
      imagePosition: 'top',
      repo: 'https://github.com/vikash1602/cardioxai',
      demo: 'https://cardioxai-9iq1.onrender.com/',
    },
    {
      id: 'haar-cascades',
      title: 'Enhanced Haar Cascades for Face Detection',
      tags: ['Python', 'OpenCV', 'Computer Vision', 'Haar Cascades', 'Image Processing'],
      description:
        'Investigated and improved traditional Haar Cascade-based face detection using OpenCV, focusing on parameter optimization to improve detection reliability under varied real-world imaging conditions. Systematically fine-tuned scaleFactor, minNeighbors and minSize instead of relying on default classifier settings, then compared the optimized detector against its baseline configuration. Evaluated performance on more than 2,000 images under varied lighting conditions using the WIDER FACE and FDDB datasets. The reported results achieved a 90% detection accuracy and 89% precision, while reducing the false-positive rate by 18% compared with default parameters. The work was documented in a research paper published in the International Research Journal of Computer Science (IRJCS), Vol. 12, Issue 09 (2025), and received second-prize recognition.',
      image: '/images/projects/haar-cascades.webp',
      imageAlt:
        'Output of the fine-tuned Haar Cascade detector: people and faces outlined with confidence scores on a street scene.',
      imagePosition: 'center',
      repo: 'https://github.com/vikash1602/optimized-haar-cascade-face-detection',
      demo: null,
    },
    {
      id: 'tata-data-viz',
      title: 'Tata Data Visualization Simulation',
      tags: ['Data Analytics', 'Excel', 'Power BI', 'Business Intelligence', 'Dashboard Design', 'Business Reporting'],
      description:
        'Completed a retail data analytics and visualization simulation focused on transforming transaction records into actionable business insights. Analysed more than 50,000 retail transaction records using Excel to investigate revenue trends, customer segments, seasonal patterns and regional performance. Designed and developed three interactive Power BI dashboards covering year-over-year revenue growth, customer retention and regional performance, providing an executive-facing view of important business indicators. Formulated eight data-driven business questions and developed analytical recommendations to help translate observed patterns into business decisions. The project demonstrates practical use of spreadsheet-based data analysis, dashboard design, business reporting and data storytelling.',
      image: '/images/projects/tata-data-viz.webp',
      imageAlt:
        'Stylised cover art for the Tata data visualisation project: three dashboard panels with charts on a black background.',
      imagePosition: 'center',
      repo: null,
      demo: null,
    },
  ],
};

// REPORTS section: renders only when real quotes (with permission) exist.
// With zero quotes the section is not rendered and is absent from navigation.
export const reports = {
  quotes: [] as { quote: string; name: string; org: string; year: string; rating: number | null }[],
};

export const contact = {
  heading: "LET'S BUILD SOMETHING.",
  sticker: 'START A PROJECT',
  availability: null as string | null,
  location: null as string | null,
  endpoint: import.meta.env.VITE_FORM_ENDPOINT as string | null,
  fields: {
    name: { label: 'Your name', placeholder: 'YOUR NAME OR COMPANY' },
    email: { label: 'Your email', placeholder: 'YOU@EXAMPLE.COM' },
    message: { label: 'Your message', placeholder: 'TELL ME ABOUT YOUR PROJECT...', rows: 4 },
  },
  submitLabel: 'TRANSMIT DATA',
};

export const footer = {
  brand: 'VIKASH.',
  tagline: 'Designing the web with raw aesthetics and explainable ideas.',
  ghostWord: 'VIKASH',
  sitemap: [
    { label: 'Home', href: '#top' },
    { label: 'Works', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
};

/* ---------------------------------------------------------------------------
   Remaining optional details. Graduation and CGPA are confirmed and are not
   listed as open items. QueueWise and CardioXAI links are already configured.
--------------------------------------------------------------------------- */
export const openItems = [
  { item: 'Location (city) and availability status', usedIn: 'About badges + Contact', state: '[[PROVIDE]]' },
  { item: 'FoodBridge live-demo and repository URLs (not verifiable from local files)', usedIn: 'FoodBridge card', state: '[[PROVIDE]]' },
  { item: 'Approve draft hero tagline / About paragraph / footer tagline', usedIn: 'Hero, About, Footer', state: '[[CONFIRM]] (drafts used)' },
  { item: 'GitHub username confirmation', usedIn: 'Coding stats', state: '[[CONFIRM]] (default: vikash1602 from resume)' },
  { item: 'IRJCS paper URL + certificate URLs (AWS, CS50P, Forage)', usedIn: 'Achievements', state: '[[PROVIDE]] (optional)' },
  { item: 'LeetCode or other coding profile username', usedIn: 'Coding stats', state: '[[PROVIDE]] (optional; omitted)' },
  { item: 'Testimonial quotes with permission (section hidden until then)', usedIn: 'Reports', state: '[[PROVIDE]]' },
  { item: 'Contact form service endpoint (Formspree/Web3Forms endpoint as VITE_FORM_ENDPOINT)', usedIn: 'Contact', state: '[[PROVIDE]]' },
  { item: 'Final deploy URL (canonical/OG/sitemap use the default Vercel subdomain until set)', usedIn: 'SEO', state: '[[CONFIRM]] (set SITE_URL env)' },
];
