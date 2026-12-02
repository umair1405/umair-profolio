import {
  PersonalInfo,
  HighlightStat,
  SkillGroup,
  ExperienceItem,
  ProjectDetail,
  EducationItem,
  CertificationItem,
  NavItem,
} from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Umair Ansari",
  fullName: "Mohd Umair Anwar Ansari",
  title: "Full Stack Developer",
  subtitles: [
    "Full Stack Developer",
    "MERN & Next.js Developer",
    "Python & FastAPI Engineer",
    "AI/ML & SaaS Developer",
  ],
  bio: "Full Stack Developer specializing in building scalable web applications, SaaS platforms, AI-powered systems, and reliable backend services using Next.js, MERN, Python/FastAPI, Docker, and AWS.",
  aboutText: [
    "I am a Full Stack Developer based in Mumbai, India, with hands-on experience designing and engineering scalable web applications, distributed SaaS platforms, and AI-powered systems. My focus is on turning complex real-world requirements into clean, resilient, and maintainable software.",
    "At Stew Digital Solutions Pvt. Ltd., I contributed to production full-stack applications spanning enterprise LMS & AI assessment engines, real-time diagnostic Lab-SaaS platforms, and WhatsApp Business Cloud API broadcast systems. My engineering toolkit bridges the TypeScript/MERN ecosystem (Next.js, React, Node.js, Express) with Python backends (FastAPI, Flask), AI/ML workflows (PyTorch, Google Gemini), and cloud infrastructure (Docker, Nginx, AWS EC2/S3).",
    "I hold a Bachelor of Engineering in Computer Science (IoT, CS, BT) with a 9.08 CGPA and a Diploma in Computer Engineering (84.34%). From multi-omics deep learning research to production cloud deployments, I bring engineering rigor and end-to-end ownership to every system I build.",
  ],
  location: {
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
  },
  email: "umair142005@gmail.com",
  phone: "+91 9152190233",
  github: "https://github.com/umair1405",
  githubUsername: "umair1405",
  linkedin: "https://www.linkedin.com/in/mohd-umair-ansari",
  resumePath: "/resume/Mohd_Umair_Anwar_Ansari_Resume.pdf",
  profileImage: "/images/profile.jpg",
  availableForWork: true,
  availabilityStatus: "Available for Full-time Roles & Projects",
};

export const navigationItems: NavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const highlightStats: HighlightStat[] = [
  {
    label: "Live Projects",
    value: 10,
    suffix: "+",
    description: "Production applications, SaaS platforms, AI systems, and client portals.",
  },
  {
    label: "Full Stack Engineering",
    value: 100,
    suffix: "%",
    description: "End-to-end coverage: frontend, Python/Node APIs, databases, queues & AWS.",
  },
  {
    label: "Academic Excellence",
    value: 9.08,
    prefix: "",
    suffix: " CGPA",
    description: "B.E. Computer Science (IoT, CS, BT), Mumbai University.",
  },
  {
    label: "Cloud Certifications",
    value: 2,
    suffix: " AWS",
    description: "AWS Academy Graduate in Cloud Foundations & Cloud Security.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend Development",
    proficiencyLevel: "Experienced With",
    description: "Building responsive, accessible, high-performance web applications and design systems.",
    skills: [
      { name: "React.js", proficiency: "experienced" },
      { name: "Next.js", proficiency: "experienced" },
      { name: "TypeScript", proficiency: "experienced" },
      { name: "JavaScript (ES6+)", proficiency: "experienced" },
      { name: "Tailwind CSS", proficiency: "experienced" },
      { name: "HTML5", proficiency: "experienced" },
      { name: "CSS3", proficiency: "experienced" },
    ],
  },
  {
    category: "Backend, APIs & Queues",
    proficiencyLevel: "Experienced With",
    description: "Designing structured REST APIs, async task queues, real-time sockets, and auth middleware.",
    skills: [
      { name: "Node.js", proficiency: "experienced" },
      { name: "Express.js", proficiency: "experienced" },
      { name: "Python", proficiency: "experienced" },
      { name: "FastAPI", proficiency: "experienced" },
      { name: "Flask", proficiency: "hands-on" },
      { name: "REST APIs", proficiency: "experienced" },
      { name: "Celery", proficiency: "hands-on" },
      { name: "BullMQ", proficiency: "hands-on" },
      { name: "Authentication & Authorization (JWT, Session, RBAC)", proficiency: "experienced" },
      { name: "Payment Gateway Integration", proficiency: "hands-on" },
    ],
  },
  {
    category: "AI, ML & Web3",
    proficiencyLevel: "Hands-on Experience",
    description: "Integrating generative AI, deep learning transformers, and Ethereum smart contracts.",
    skills: [
      { name: "PyTorch", proficiency: "hands-on" },
      { name: "Scikit-learn", proficiency: "hands-on" },
      { name: "Google Gemini AI", proficiency: "experienced" },
      { name: "Solidity", proficiency: "hands-on" },
      { name: "Ethers.js", proficiency: "hands-on" },
    ],
  },
  {
    category: "Databases & Storage",
    proficiencyLevel: "Experienced With",
    description: "Schema modeling, query optimization, indexing, caching, and data integrity.",
    skills: [
      { name: "MongoDB", proficiency: "experienced" },
      { name: "PostgreSQL", proficiency: "experienced" },
      { name: "SQL / MySQL", proficiency: "experienced" },
      { name: "Redis", proficiency: "hands-on" },
    ],
  },
  {
    category: "Cloud, DevOps & Systems",
    proficiencyLevel: "Hands-on Experience",
    description: "Containerized deployments, reverse proxies, cloud hosting, and CI/CD workflows.",
    skills: [
      { name: "AWS EC2", proficiency: "experienced" },
      { name: "AWS S3", proficiency: "experienced" },
      { name: "Docker", proficiency: "experienced" },
      { name: "Nginx", proficiency: "hands-on" },
      { name: "Linux", proficiency: "experienced" },
      { name: "Vercel Deployment", proficiency: "experienced" },
      { name: "Git & GitHub Workflows", proficiency: "experienced" },
    ],
  },
  {
    category: "Developer Tools",
    proficiencyLevel: "Experienced With",
    description: "Day-to-day development, debugging, API testing, and process management tools.",
    skills: [
      { name: "Postman", proficiency: "experienced" },
      { name: "VS Code", proficiency: "experienced" },
      { name: "Git CLI", proficiency: "experienced" },
      { name: "PM2", proficiency: "hands-on" },
      { name: "npm / pnpm", proficiency: "experienced" },
    ],
  },
];

export const experienceData: ExperienceItem[] = [
  {
    id: "stew-digital-solutions",
    role: "Full Stack Developer",
    company: "Stew Digital Solutions Pvt. Ltd.",
    companyUrl: undefined,
    location: "Mumbai, India",
    period: {
      start: "July 2026",
      end: "October 2026",
      isCurrent: false,
    },
    summary:
      "Engineered, deployed, and maintained production full-stack SaaS platforms, AI-assisted assessment pipelines, real-time diagnostic systems, and cloud communication workflows.",
    responsibilities: [
      "Architected and built the Saraswati Exam Portal (Enterprise LMS & Competitive Exam Platform) using Next.js 15, Express 5, MongoDB, Redis/BullMQ grading workers, Google Gemini (gemini-2.5-flash) AI mentor reviews, Puppeteer + MathJax two-column PDF generation, and a custom DOCX/OMML math parser.",
      "Engineered the GOLDSCOPE ASSAY Lab-SaaS (Nagesh Touch Lab) with Next.js 14, TypeScript, Express, MongoDB, Socket.io branch-scoped updates, PDFKit A5 certificate generation, MSG91/Meta WhatsApp delivery, and a C# WinForms WinFTM desktop capture agent.",
      "Developed a multi-tenant WhatsApp Business API SaaS integrating Meta Embedded Signup OAuth (Graph API v22.0), PapaParse CSV contact ingestion, live Meta template syncing, and rate-limited broadcast dispatch.",
      "Built the Dr. Ankur Bhanushali Surgical Care website & custom CMS using Next.js 16, React 19, Express 5, MongoDB, and Cloudinary, featuring dynamic head script injection and database-backed root SEO verification files.",
      "Managed production cloud deployments on AWS EC2 with two-stage Docker containers (Chromium, LibreOffice, ImageMagick), Nginx reverse proxies, SSL/TLS certificates, and PM2 process management.",
    ],
    keyAchievements: [
      "Delivered the Saraswati Exam Portal with BullMQ async grading, Gemini AI mentor reviews, and Puppeteer/MathJax A4 exam PDF export.",
      "Shipped the live GOLDSCOPE ASSAY Lab-SaaS (nageshtouchlab.com) across multiple branches with real-time Socket.io queues, PDFKit A5 certificates, and a C# WinFTM XRF capture agent.",
      "Built multi-tenant Meta WhatsApp Business API onboarding (Embedded Signup) and template broadcast workflows.",
      "Shipped a custom Next.js 16 + Express 5 + Cloudinary clinic CMS with dynamic SEO verification file serving.",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "Node.js",
      "MongoDB",
      "Google Gemini AI",
      "BullMQ",
      "Redis",
      "Socket.io",
      "PDFKit",
      "Zod",
      "Docker",
      "Nginx",
      "PM2",
      "AWS EC2",
    ],
  },
];

export const projectsData: ProjectDetail[] = [
  {
    id: "pdf-toolbox",
    slug: "pdf-toolbox-saas",
    title: "PDF Toolbox — Distributed Document Conversion & OCR SaaS",
    tagline: "18 active PDF & document tools (33 registered) powered by Next.js 15, FastAPI, Celery, Redis, PostgreSQL, PyMuPDF, LibreOffice, and Tesseract OCR.",
    category: "SaaS Application",
    featured: true,
    description:
      "A modular, containerized PDF manipulation and document conversion SaaS platform. Features a Next.js 15 TypeScript frontend with interactive page organizers and rotation editors, paired with a Python FastAPI backend that dispatches 15 conversion and OCR engines to asynchronous Celery workers backed by Redis and PostgreSQL.",
    problemStatement:
      "Synchronous PDF conversions, multi-page Tesseract OCR extraction, and LibreOffice Office-to-PDF transforms block web server threads and cause HTTP request timeouts under concurrent load.",
    myContribution:
      "Architected the full distributed pipeline: built the Next.js 15 TypeScript frontend (Zustand, TanStack Query, @dnd-kit, react-pdf), engineered FastAPI /api/v1 endpoints with PostgreSQL + Alembic tracking, implemented 15 Celery + Redis worker engines, and containerized the 5-service stack with Docker and Nginx.",
    technicalImplementation: [
      "Built FastAPI /api/v1 REST endpoints for JWT auth, validated file uploads (up to 100 MB), asynchronous job creation, 1-second job status polling, and raw/converted file streaming.",
      "Implemented 15 asynchronous Celery worker engines covering merge, split, extract, remove pages, rotate, organize, compress, OCR (Tesseract + PyMuPDF), PDF/A conversion, and bidirectional Word/Excel/PowerPoint/Image transforms via LibreOffice, Ghostscript, pdf2docx, and pdfplumber.",
      "Engineered an 8-iteration binary-search JPEG quality + rasterization fallback compressor (compress_pdf) and a 3-tier PDF/A fallback cascade (LibreOffice PDF/A-1b → Ghostscript PDF/A-2b → PyMuPDF).",
      "Built interactive Next.js 15 two-step tool editors using @dnd-kit for drag-and-drop page reordering and react-pdf for live page previews and rotation.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Preventing API timeouts during CPU-intensive multi-page Tesseract OCR and LibreOffice jobs.",
        solution: "Offloaded all 15 processing engines to asynchronous Celery + Redis worker queues with non-blocking job ID polling.",
      },
      {
        challenge: "Hitting strict target file sizes when compressing image-heavy PDFs.",
        solution: "Implemented an 8-iteration binary search over JPEG quality levels with a deep rasterization fallback when standard recompression is insufficient.",
      },
    ],
    techStack: [
      "Next.js 15",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Celery",
      "Redis",
      "PyMuPDF",
      "Tesseract OCR",
      "LibreOffice",
      "Docker",
      "Nginx",
    ],
    keyFeatures: [
      "18 Active Document & PDF Tools Across 7 Categories (33 Registered)",
      "Asynchronous Celery + Redis Workers with 15 Python Processing Engines",
      "Interactive @dnd-kit Page Organizer & react-pdf Rotation Editor",
      "Binary-Search PDF Compression & 3-Tier PDF/A Conversion Cascade",
      "5-Container Docker Stack (Next.js, FastAPI, Celery, Postgres, Redis, Nginx)",
    ],
    githubUrl: "https://github.com/umair1405/saas_pdf-converter",
    isLiveDemoAvailable: false,
    isRepoPublic: true,
    previewImage: "/projects/pdf-toolbox.png",
  },
  {
    id: "biofusionformer",
    slug: "biofusionformer-multi-omics",
    title: "BioFusionFormer — Multi-Omics Pathway Transformer",
    tagline: "B.E. Capstone: Pathway-aware cross-modal Transformer for Wilms tumor histology classification (N=121, 0.8716 AUROC across 25 outer folds) with Captum XAI.",
    category: "Full Stack",
    featured: true,
    description:
      "A bioinformatics deep learning and explainable AI (XAI) research platform developed as a B.E. Capstone project. BioFusionFormer fuses 3 mandatory omics modalities (mRNA, miRNA, DNA methylation) projected onto 192 Reactome pathways using biologically masked encoders and a biased cross-modal Transformer to classify Wilms tumor histology (Favorable vs. Unfavorable/Anaplasia) on the NCI TARGET-WT cohort (N=121).",
    problemStatement:
      "High-dimensional multi-omics datasets (21,984 combined features) on small clinical cohorts (N=121) suffer from severe overfitting, data leakage, and lack of pathway-level interpretability.",
    myContribution:
      "Engineered the PyTorch BioFusionFormer architecture (PathwayModalityEncoder with MaskedLinear, BiasedCrossModalAttention, AdaptiveModalityGate), built a leakage-free 25-fold nested CV evaluation pipeline with Nadeau-Bengio corrected CIs, integrated Captum Integrated Gradients XAI, and built a 5-page Streamlit research prototype.",
    technicalImplementation: [
      "Projected mRNA (11,171 genes), miRNA (1,035 precursors), and DNA methylation (9,778 promoters) onto 192 Reactome pathways using MaskedLinear layers that zero both masked weights and backward gradients (47,221 effective free parameters).",
      "Built a 2-layer Pre-LayerNorm PathwayCrossModalTransformer with BiasedCrossModalAttention driven by a biological pathway hierarchy bias matrix, fused via an AdaptiveModalityGate with modality dropout (p=0.2).",
      "Evaluated across 25 outer folds (Repeated Stratified 5x5-fold CV), achieving 0.8716 AUROC (Nadeau-Bengio 95% CI [0.8023, 0.9408]), 0.8332 AUPRC, 0.7697 Macro-F1, and 0.1213 Platt-calibrated Brier score.",
      "Built a 5-page Streamlit GUI with schema validation (>=90% feature coverage), SHA-256 checkpoint manifest verification, per-patient modality gate weights, and Captum Integrated Gradients pathway rankings.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Preventing optimistic evaluation bias and data leakage on a small clinical cohort (N=121).",
        solution: "Enforced strict fold-isolated SimpleImputer/StandardScaler preprocessing across 25 outer folds and reported Nadeau-Bengio corrected confidence intervals.",
      },
      {
        challenge: "Identifying and eliminating a pathway attribution artefact from 726 unmapped miRNAs.",
        solution: "Audited fallback token wiring to pathway P-1 (R-HSA-350562) and excluded the artefact from Captum Integrated Gradients rankings.",
      },
    ],
    techStack: [
      "Python",
      "PyTorch",
      "Cross-Modal Transformers",
      "Captum (Integrated Gradients)",
      "Scikit-learn",
      "Streamlit",
      "Pandas",
    ],
    keyFeatures: [
      "Pathway-Masked Encoders & Biased Cross-Modal Attention in PyTorch",
      "0.8716 AUROC & 0.8332 AUPRC Across 25 Outer Folds (TARGET-WT, N=121)",
      "Captum Integrated Gradients (XAI) & Adaptive Modality Gate Inspection",
      "5-Page Streamlit Research Prototype with SHA-256 Manifest Verification",
    ],
    isLiveDemoAvailable: false,
    isRepoPublic: false,
    previewImage: "/projects/biofusionformer.png",
  },
  {
    id: "enterprise-lms-ai",
    slug: "enterprise-lms-ai-assessment",
    title: "Saraswati Exam Portal — Enterprise LMS & AI Assessment",
    tagline: "Full-stack competitive exam & LMS platform built with Next.js 15, Express 5, MongoDB, Redis/BullMQ, Google Gemini AI, Puppeteer + MathJax, and Docker.",
    category: "Full Stack",
    featured: true,
    description:
      "A production Learning Management System and competitive examination platform (MHT-CET, Grand/Super-Grand Tests, Full-Length Tests, Custom Quizzes, and Subjective Paper Checking) engineered at Stew Digital Solutions Pvt. Ltd. Features BullMQ asynchronous grading workers, Google Gemini (gemini-2.5-flash) AI mentor reviews, Puppeteer + MathJax A4 exam PDF export, and a custom DOCX/OMML math parser.",
    problemStatement:
      "Coaching institutes need to ingest complex Word (.docx) exam papers containing mathematical equations and diagrams, run high-concurrency timed exams, generate print-ready two-column question papers, and deliver personalized student feedback at scale.",
    myContribution:
      "Engineered the Next.js 15 + React 19 client and Express 5 + TypeScript backend, built the Redis + BullMQ asynchronous grading worker, integrated Google Gemini (gemini-2.5-flash) mentor reviews, implemented Puppeteer + MathJax two-column PDF generation, and containerized the two-stage Docker + Nginx + PM2 stack on AWS EC2.",
    technicalImplementation: [
      "Built a hybrid DOCX/XML parser (omml2mathml, ImageMagick/libwmf, LibreOffice, CloudConvert, Mathpix OCR) to extract questions, OMML math equations, and WMF/EMF diagrams into structured MongoDB question banks.",
      "Implemented Redis caching (QuizCacheService) and a concurrency-5 BullMQ grading worker (with rate limiting and exponential backoff) for automated MHT-CET and subjective exam evaluation.",
      "Engineered Puppeteer + MathJax SVG two-column A4 PDF generation with deterministic question shuffling for test papers, merged papers, and question banks.",
      "Integrated Google Gemini (gemini-2.5-flash) to generate personalized academic mentor reviews from student analytics and recent exam attempts.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Converting legacy Word OMML equations and WMF/EMF formula images into web- and PDF-ready formats.",
        solution: "Built a multi-stage DOCX pipeline combining omml2mathml, ImageMagick (libwmf), LibreOffice, and Mathpix OCR.",
      },
      {
        challenge: "Handling heavy 500 MB DOCX uploads and concurrent exam submissions without blocking the API.",
        solution: "Configured PM2 with 1500M memory limits behind Nginx and offloaded grading to BullMQ Redis worker queues.",
      },
    ],
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Express 5",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Google Gemini AI",
      "Puppeteer",
      "Docker",
      "AWS EC2",
    ],
    keyFeatures: [
      "DOCX/OMML Math & Diagram Parser with Mathpix OCR & ImageMagick",
      "BullMQ + Redis Concurrency-5 Asynchronous Exam Grading Workers",
      "Google Gemini (gemini-2.5-flash) Personalized AI Mentor Reviews",
      "Puppeteer + MathJax SVG Two-Column A4 Exam Paper PDF Export",
      "Two-Stage Docker + Nginx + PM2 + Certbot Deployment on AWS EC2",
    ],
    isLiveDemoAvailable: false,
    isRepoPublic: false,
    previewImage: "/projects/lms.png",
  },
  {
    id: "nagesh-touch-lab",
    slug: "lab-saas-nagesh-touch-lab",
    title: "GOLDSCOPE ASSAY — Lab-SaaS (Nagesh Touch Lab)",
    tagline: "Live multi-branch gold & silver purity testing SaaS with Socket.io queues, PDFKit A5 certificates, WhatsApp delivery, and a C# WinFTM desktop capture agent.",
    category: "SaaS Application",
    featured: true,
    description:
      "A live multi-tenant, multi-branch precious metal (gold & silver) assaying Lab-SaaS engineered at Stew Digital Solutions Pvt. Ltd. for Nagesh Touch Lab (Kalyan West/East, Ulhasnagar, Dombivli East). Manages reception intake, atomic IST-dated daily tokens, concurrency-safe tester queues, XRF machine capture integration, A5 PDFKit certificates, and automated WhatsApp report delivery.",
    problemStatement:
      "Multi-branch assay labs need strict branch isolation, collision-free daily token numbering, real-time queue synchronization between reception and XRF testers, and instant certificate delivery without manual screenshot handling.",
    myContribution:
      "Built the Next.js 14 TypeScript frontend and Express + TypeScript + MongoDB backend, implemented atomic daily token counters and Socket.IO branch rooms, engineered PDFKit A5 digital and pre-printed stationery certificates, integrated MSG91/Meta WhatsApp delivery, and built the C# WinForms WinFTM desktop capture agent.",
    technicalImplementation: [
      "Engineered multi-branch RBAC (RECEPTIONIST, TESTER, ORGANIZATION_ADMIN, SUPER_ADMIN) with atomic IST-dated daily tokens (e.g., KW-20261006-001) and findOneAndUpdate queue claiming.",
      "Integrated Socket.IO rooms scoped per organization and branch for live queue transitions (WAITING → TESTING → PARTIAL → SENT).",
      "Generated PDFKit A5 landscape certificates supporting both full digital layouts and pre-printed stationery (-print.pdf) with embedded WinFTM XRF screenshots.",
      "Built a C# WinForms desktop agent (WinFTM-Capture-Agent) with global F9 hotkey and FindWindow auto-detection to capture XRF machine screenshots and upload them to /api/v1/machine/capture-report, triggering automated MSG91/Meta WhatsApp delivery.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Eliminating manual file transfers from legacy Windows XRF testing software (WinFTM) to the web SaaS.",
        solution: "Built a C# WinForms tray/overlay agent that polls the active token, captures the WinFTM window via F9 hotkey, and posts base64 reports directly to the API.",
      },
      {
        challenge: "Supporting both digital PDF sharing and physical pre-printed lab stationery from one pipeline.",
        solution: "Parameterized the PDFKit A5 generator with includeHeader toggles and exact coordinate mapping for pre-printed forms.",
      },
    ],
    techStack: [
      "Next.js 14",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "PDFKit",
      "Zod",
      "C# WinForms",
      "MSG91 / WhatsApp API",
    ],
    keyFeatures: [
      "Multi-Branch Isolation with Atomic IST-Dated Daily Token Counters",
      "Real-Time Branch-Scoped Socket.IO Tester Queues",
      "PDFKit A5 Digital & Pre-Printed Stationery Certificates",
      "Custom C# WinForms WinFTM XRF Desktop Capture Agent (F9 Hotkey)",
      "Automated MSG91 & Meta WhatsApp Certificate Delivery",
    ],
    liveUrl: "https://nageshtouchlab.com",
    isLiveDemoAvailable: true,
    isRepoPublic: false,
    previewImage: "/projects/nagesh.png",
  },
  {
    id: "bst-surgical-care",
    slug: "dr-ankur-bhanushali-surgical-cms",
    title: "Dr. Ankur Bhanushali — Surgical Care & Custom CMS",
    tagline: "Full-stack medical clinic platform & custom CMS built with Next.js 16, React 19, Express 5, MongoDB, Cloudinary, and dynamic SEO file serving.",
    category: "Full Stack",
    featured: false,
    description:
      "A production clinic website and custom content management system built at Stew Digital Solutions Pvt. Ltd. for Dr. Ankur Bhanushali (Surgical Care, Thane). Combines public patient pages (surgical care, gallery, updates, appointments) with a JWT-protected admin CMS, Cloudinary media uploads, dynamic head script injection, and database-backed root SEO verification files.",
    problemStatement:
      "Medical practices need full control over surgical service pages, gallery media, patient testimonials, appointment inquiries, and search-engine verification files without redeploying code.",
    myContribution:
      "Built the Next.js 16 + React 19 (React Compiler) public site and /admin CMS, engineered the Express 5 + MongoDB + Cloudinary REST API, implemented dynamic <head> script injection, and configured Next.js fallback rewrites for database-backed root verification files.",
    technicalImplementation: [
      "Built public pages (Home, About, Surgical Care, Gallery, Updates, Make an Appointment) hydrated by a singleton SiteContent MongoDB model.",
      "Implemented a JWT-authenticated /admin CMS for managing hero, about, services, gallery, testimonials, updates, contact messages, and general settings.",
      "Integrated Multer memoryStorage streaming directly to Cloudinary (with /tmp/uploads serverless fallback).",
      "Configured Next.js fallback rewrites (/:filename.(html|htm|txt|xml|json)) proxying to /api/root-file/:filename so verification files (Google/Bing/robots.txt) are managed from the CMS.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Serving dynamic search-engine verification files (e.g., google*.html, BingSiteAuth.xml) at the domain root without static redeploys.",
        solution: "Added a Next.js fallback rewrite to an API route backed by MongoDB SiteContent.rootFiles.",
      },
      {
        challenge: "Supporting media uploads reliably in Vercel serverless environments.",
        solution: "Streamed Multer memory buffers directly to Cloudinary with a /tmp/uploads fallback when running on Vercel.",
      },
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "Express 5",
      "MongoDB",
      "Cloudinary",
      "JWT",
      "Multer",
      "Vercel",
    ],
    keyFeatures: [
      "Full Custom Admin CMS (/admin) with JWT Authentication",
      "Cloudinary Media Pipeline with Serverless /tmp Fallback",
      "Dynamic Root SEO & Verification File Serving from MongoDB",
      "Dynamic Head Script Injection & Appointment Inquiry Management",
    ],
    isLiveDemoAvailable: false,
    isRepoPublic: false,
    previewImage: "/projects/lms.png",
  },
  {
    id: "senora-co",
    slug: "senora-co-ecommerce",
    title: "Senora & Co — Luxury Boutique E-Commerce & Merchant Portal",
    tagline: "Full-stack women's apparel storefront & merchant admin portal built with React 19, Vite, Tailwind CSS v4, Express, MongoDB Atlas, and Vercel.",
    category: "Full Stack",
    featured: false,
    description:
      "A luxury boutique e-commerce storefront and merchant admin portal for Senora & Co (Calicut/Kozhikode). Built with React 19, Vite, and Tailwind CSS v4 on the frontend and Express + Mongoose (MongoDB Atlas) on Vercel Serverless, featuring MP4 video reel carousels, multi-currency support (INR/AED/USD), 1-click WhatsApp ordering, and a full merchant dashboard.",
    problemStatement:
      "Boutique apparel brands need an editorial storefront with video lookbooks, multi-currency pricing, WhatsApp-assisted checkout, and an owner portal to manage orders, coupons, and catalog inventory.",
    myContribution:
      "Built the React 19 + Tailwind CSS v4 storefront and /admin Merchant Portal, engineered the Express + Mongoose REST API (products, orders, coupons, auth) with auto-seeding, implemented multi-layer offline JSON/localStorage fallbacks, and deployed as a Vercel monorepo.",
    technicalImplementation: [
      "Built an auto-playing image + MP4 video reel hero carousel, category filtering, lookbook feed, slide-over CartDrawer (₹1,999 free shipping bar), and CheckoutModal with printable receipts and canvas-confetti.",
      "Implemented multi-currency display (INR, AED, USD) and 1-click WhatsApp (wa.me) product and cart order link generators.",
      "Engineered a Merchant Admin Portal (/admin) with KPI cards (Gross Sales, Orders, AOV), order status updates, printable invoices, coupon management, and multi-image catalog CRUD.",
      "Added resilient fallback layers: Express routes fall back to JSON/in-memory stores if MongoDB is unreachable, and StoreContext persists cart/catalog state in localStorage.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Keeping the storefront and catalog functional even during database or network cold-starts.",
        solution: "Implemented multi-layer fallbacks across both Express API routes (JSON + in-memory stores) and React StoreContext (localStorage + static catalog).",
      },
    ],
    techStack: [
      "React 19",
      "Vite",
      "Tailwind CSS v4",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Vercel Serverless",
    ],
    keyFeatures: [
      "Video Reel Hero Carousel, Multi-Currency (INR/AED/USD) & Promo Codes",
      "1-Click WhatsApp Ordering & Printable Order Receipts",
      "Merchant Admin Portal (/admin) for Orders, Coupons & Catalog CRUD",
      "Resilient Multi-Layer MongoDB + LocalStorage Fallback Architecture",
    ],
    liveUrl: "https://senora-co.vercel.app/",
    githubUrl: "https://github.com/umair1405/sco-prj",
    isLiveDemoAvailable: true,
    isRepoPublic: true,
    previewImage: "/projects/senora.png",
  },
  {
    id: "givechain",
    slug: "givechain-ethereum-donation-tracking",
    title: "GiveChain — Decentralized Ethereum Donation & Governance DApp",
    tagline: "Multi-contract Ethereum Sepolia DApp built with Solidity 0.8.4 (DonationCore, CampaignManager, AdminManager), ethers.js v5, MetaMask, and jsPDF.",
    category: "Full Stack",
    featured: false,
    description:
      "A decentralized Ethereum (Sepolia Testnet) donation tracking and governance DApp powered by three Solidity ^0.8.4 smart contracts (DonationCore, CampaignManager, AdminManager). Supports one-time and recurring NGO donations, goal-based campaigns with matching pools and refunds, 24-hour time-locked multi-sig admin withdrawals, and a 6-tab DApp with achievement badges and PDF receipts.",
    problemStatement:
      "Charitable platforms lack verifiable on-chain fund governance, automated donor refunds when campaigns miss targets, and transparent multi-approver withdrawal controls.",
    myContribution:
      "Wrote and deployed the 3 Solidity ^0.8.4 smart contracts on Ethereum Sepolia, built the 6-tab Vanilla JS + ethers.js v5.7.2 DApp with MetaMask integration, and implemented jsPDF receipts, CSV exports, and real-time 15-second + event-listener chain synchronization.",
    technicalImplementation: [
      "Built DonationCore.sol for verified NGO management, one-time/message donations, and recurring donation schedules.",
      "Built CampaignManager.sol supporting goal/deadline campaigns, 1–500% matching pools (_processMatching), on-chain impact metrics, milestones, and donor claimRefund() when goals are missed.",
      "Built AdminManager.sol enforcing multi-sig approver governance, a 24-hour timelock (WITHDRAWAL_DELAY), and a 10 ETH daily withdrawal limit.",
      "Developed a 6-tab frontend (Dashboard, Donate, Campaigns, Community, Transparency, Admin) featuring 19 achievement badges, SVG giving-goal rings, weekly streaks, leaderboard, CSV exports, and jsPDF receipts.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Preventing unilateral or instant draining of donated NGO funds by a single admin key.",
        solution: "Implemented multi-sig proposal/approval workflows with a 24-hour timelock and 10 ETH daily cap in AdminManager.sol.",
      },
      {
        challenge: "Keeping UI balances, countdowns, and transaction histories synchronized with Sepolia.",
        solution: "Combined ethers.js v5 contract event listeners with 15-second polling and automatic jsPDF fallback generation for NGO documents.",
      },
    ],
    techStack: [
      "Solidity (0.8.4)",
      "Ethereum (Sepolia)",
      "Ethers.js v5",
      "MetaMask",
      "JavaScript",
      "jsPDF",
    ],
    keyFeatures: [
      "3 Solidity Smart Contracts (DonationCore, CampaignManager, AdminManager)",
      "Multi-Sig & 24-Hour Time-Locked Admin Withdrawals (10 ETH Daily Cap)",
      "Matching Pools (1–500%), Recurring Donations & Automated Refunds",
      "6-Tab DApp with 19 Badges, Leaderboard, CSV Exports & jsPDF Receipts",
    ],
    githubUrl: "https://github.com/umair1405/donation-tracking-system",
    isLiveDemoAvailable: false,
    isRepoPublic: true,
    previewImage: "/projects/givechain.png",
  },
  {
    id: "gymorphix",
    slug: "gymorphix-gym-management-saas",
    title: "Gymorphix — Multi-Role Gym Management SaaS",
    tagline: "Full-stack fitness SaaS with 3-role RBAC (Admin, Trainer, Member), 14 FastAPI routers, PostgreSQL/Alembic, Razorpay HMAC verification, and Chart.js.",
    category: "SaaS Application",
    featured: false,
    description:
      "A full-stack Gym Management SaaS powered by FastAPI, PostgreSQL (12+ SQLAlchemy models, 10 Alembic migrations), React 18, Chart.js, and Razorpay. Supports three authenticated roles (Admin, Trainer, Member) plus a guest demo mode, IST daily attendance check-in/out, workout & diet plans, fitness calculators, and Gmail SMTP background notifications.",
    problemStatement:
      "Fitness centers struggle with fragmented member records, manual Razorpay/fee verification, daily attendance tracking, and coordinating trainer-assigned diet and workout plans.",
    myContribution:
      "Engineered the 14-router FastAPI backend with OAuth2/HS256 JWT RBAC, designed 12+ SQLAlchemy models with Alembic migrations, integrated Razorpay order creation & HMAC-SHA256 verification, and built the React 18 + Vite + Chart.js role-based dashboards.",
    technicalImplementation: [
      "Mounted 14 FastAPI routers (/auth, /attendance, /workout, /users, /trainers, /payments, /notifications, /admin, /dashboard, /progress, /plans, /analytics, /diet-plans, /newsletter) backed by PostgreSQL + Alembic.",
      "Integrated Razorpay order creation and HMAC-SHA256 signature verification to activate memberships and record payments atomically.",
      "Implemented IST (UTC+5:30) one-per-day member self check-in/check-out and trainer attendance marking, plus FastAPI BackgroundTasks for Gmail SMTP email alerts.",
      "Built role-specific React 18 dashboards with Chart.js progress graphs, fitness calculators (Calorie, Macro, 1RM), and a guest demo fallback mode.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Ensuring membership activations only occur after tamper-proof payment confirmation.",
        solution: "Verified Razorpay payment signatures server-side using HMAC-SHA256 before activating Membership records.",
      },
    ],
    techStack: [
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "React 18",
      "Chart.js",
      "Razorpay",
      "JWT",
    ],
    keyFeatures: [
      "3-Role RBAC (Admin, Trainer, Member) + Guest Demo Mode",
      "14 FastAPI Routers & 12+ SQLAlchemy Models with Alembic Migrations",
      "Razorpay Checkout with Server-Side HMAC-SHA256 Verification",
      "IST Daily Attendance, Chart.js Progress & Fitness Calculators",
    ],
    liveUrl: "https://online-gym-nine.vercel.app",
    githubUrl: "https://github.com/umair1405/newGYM-app",
    isLiveDemoAvailable: true,
    isRepoPublic: true,
    previewImage: "/projects/gym.png",
  },
  {
    id: "road-safety-guard",
    slug: "road-safety-guard-geospatial",
    title: "Road Safety Guard — Incident Reporting & Analytics Platform",
    tagline: "MERN-architected road safety platform featuring Recharts analytics, severity-weighted hotspot aggregations, live webcam evidence capture, and JWT admin APIs.",
    category: "Full Stack",
    featured: false,
    description:
      "A full-stack road accident reporting, verification, and analytics platform built with React 18, Tailwind CSS, Recharts, Express.js, MongoDB, and JWT. Enables live webcam/photo incident reporting, filterable incident feeds, zoomable evidence inspection, and severity-weighted hotspot analytics.",
    problemStatement:
      "Commuters and safety officers lack a structured platform to capture visual incident evidence, verify reports, and analyze time-of-day and hotspot accident trends.",
    myContribution:
      "Engineered the Express + Mongoose + JWT + Multer backend (including parallel MongoDB aggregation pipelines for hotspots and time-of-day buckets) and built the React 18 + Recharts frontend with live getUserMedia webcam capture and localStorage demo persistence.",
    technicalImplementation: [
      "Built Express REST APIs (/api/auth, /api/accidents, /api/analytics, /api/admin) with bcryptjs password hashing, JWT RBAC (user, officer, admin), and Multer image uploads.",
      "Implemented parallel MongoDB aggregation pipelines in /api/analytics/dashboard for severity/category/weather distributions, 12-month trends, $switch time-of-day buckets, and top 6 severity-weighted hotspots.",
      "Built the React 18 + Recharts frontend with live navigator.mediaDevices.getUserMedia webcam capture, FileReader photo uploads, dynamic vehicle lists, and zoomable evidence modals.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Allowing instant incident reporting with visual proof even on mobile/desktop browsers without pre-saved files.",
        solution: "Integrated navigator.mediaDevices.getUserMedia for live camera capture alongside FileReader image uploads and localStorage offline demo fallback.",
      },
    ],
    techStack: [
      "React 18",
      "Recharts",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Multer",
    ],
    keyFeatures: [
      "Live Webcam (getUserMedia) & Photo Evidence Incident Reporting",
      "Parallel MongoDB Aggregation Pipelines for Hotspots & Trends",
      "Interactive Recharts Dashboards & Zoomable Evidence Inspection",
      "JWT-Protected Admin Verification & Role Management APIs",
    ],
    liveUrl: "https://road-safety-guard-cyan.vercel.app/dashboard",
    isLiveDemoAvailable: true,
    isRepoPublic: false,
    previewImage: "/projects/road-safety.png",
  },
  {
    id: "crop-recommendation",
    slug: "crop-recommendation-ml-engine",
    title: "Crop Recommendation System — Agronomic ML Engine",
    tagline: "Supervised ML Flask app recommending 22 crops from 7 soil/climate parameters (99.32% RandomForest / 99.55% GaussianNB accuracy) with agronomic validation.",
    category: "Backend / API",
    featured: false,
    description:
      "An agronomic machine learning web application that predicts the optimal crop among 22 balanced crop classes from 7 soil and climate parameters (N, P, K, temperature, humidity, soil pH, rainfall). Trained and benchmarked across 10 Scikit-learn classifiers on 2,200 samples and served via a Python Flask + Bootstrap 5 web app.",
    problemStatement:
      "Selecting crops without data-driven analysis of soil nutrient ratios (N-P-K), pH, and local climate reduces agricultural yield and resource efficiency.",
    myContribution:
      "Analyzed the 2,200-sample balanced dataset, benchmarked 10 Scikit-learn classifiers, built the dual MinMaxScaler + StandardScaler preprocessing pipeline, and developed the Flask inference server with agronomic bounds validation and a 22-crop catalog UI.",
    technicalImplementation: [
      "Benchmarked 10 Scikit-learn classifiers on an 80/20 split of 2,200 samples (22 crops × 100 samples): GaussianNB (99.55%), RandomForestClassifier (99.32%, serialized to model.pkl), Bagging (99.09%), DecisionTree (98.86%), and GradientBoosting (98.18%).",
      "Applied dual MinMaxScaler and StandardScaler transforms before RandomForest inference in Flask.",
      "Implemented server-side validate_inputs() enforcing agronomic bounds (N: 0–140, P: 5–145, K: 5–300, Temp: 10–40°C, Humidity: 20–95%, pH: 4.5–9.0, Rainfall: 20–300 mm) plus a /crops catalog view.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Preventing out-of-distribution soil or weather inputs from producing misleading crop predictions.",
        solution: "Added explicit server-side agronomic range validation (validate_inputs) with clear Bootstrap error alerts before running inference.",
      },
    ],
    techStack: [
      "Python",
      "Scikit-learn",
      "Flask",
      "Pandas",
      "NumPy",
      "Bootstrap 5",
    ],
    keyFeatures: [
      "10-Classifier Benchmark (99.32% RandomForest / 99.55% GaussianNB)",
      "Dual MinMaxScaler & StandardScaler Inference Pipeline",
      "Server-Side Agronomic Range Validation & 22-Crop Catalog UI",
    ],
    githubUrl: "https://github.com/umair1405/crop-recommdation",
    isLiveDemoAvailable: false,
    isRepoPublic: true,
    previewImage: "/projects/crop-ml.png",
  },
  {
    id: "whatsapp-broadcast",
    slug: "whatsapp-broadcast-application",
    title: "WhatsApp Business Cloud API Broadcast SaaS",
    tagline: "Multi-tenant WhatsApp SaaS with Meta Embedded Signup OAuth, Graph API template syncing, PapaParse CSV ingestion, and rate-limited broadcast dispatch.",
    category: "Backend / API",
    featured: false,
    description:
      "A multi-tenant WhatsApp Business API SaaS platform engineered at Stew Digital Solutions Pvt. Ltd. Enables businesses to onboard via Meta Embedded Signup OAuth (Graph API v22.0), manage contacts and groups via PapaParse CSV bulk upload, sync approved Meta message templates, and dispatch rate-limited template broadcast campaigns.",
    problemStatement:
      "Businesses need a self-serve, multi-tenant portal to connect their WhatsApp Business Account (WABA), ingest bulk CSV contact lists, sync Meta-approved templates, and dispatch campaigns without manual API scripting.",
    myContribution:
      "Engineered the Next.js 16 + Zustand client and Express 5 + TypeScript + MongoDB backend, implemented Meta Embedded Signup OAuth token/WABA resolution, built PapaParse CSV contact ingestion & group management, and implemented rate-limited Graph API v21.0 broadcast dispatch and Meta webhook verification.",
    technicalImplementation: [
      "Built Meta Embedded Signup OAuth (/meta/onboarding/url & /callback) exchanging auth codes via Graph API v22.0 to resolve and persist WABA ID, Business ID, Phone Number ID, and access tokens.",
      "Implemented contact & group CRUD with PapaParse CSV bulk ingestion, pagination, and Indian phone number normalization (91XXXXXXXXXX).",
      "Built live Meta template fetching (GET /campaign/meta-templates) and sequential broadcast dispatch via Graph API v21.0 with an 80ms rate-limit delay and per-recipient MongoDB status logging.",
      "Configured Nodemailer email OTP auth, template draft CRUD, campaign history management, and Meta webhook verification/event endpoints (/webhooks/meta).",
    ],
    challengesAndSolutions: [
      {
        challenge: "Automating complex Meta WABA and phone number onboarding for non-technical business users.",
        solution: "Implemented Meta Embedded Signup OAuth to automatically resolve and store WABA ID, Business ID, and Phone Number ID in a single callback.",
      },
      {
        challenge: "Avoiding Meta Graph API rate-limit bursts during bulk template broadcasts.",
        solution: "Normalized recipient phone numbers and paced sequential Graph API v21.0 dispatch with an 80ms delay while logging per-recipient message IDs.",
      },
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Zustand",
      "Express 5",
      "MongoDB",
      "Meta WhatsApp Cloud API",
      "PapaParse",
    ],
    keyFeatures: [
      "Meta Embedded Signup OAuth (Auto-Resolving WABA & Phone Number IDs)",
      "Live Meta Template Sync & Sequential Rate-Limited Broadcast Dispatch",
      "PapaParse CSV Bulk Contact Ingestion & Group Management",
      "Email OTP Auth, Campaign History & Meta Webhook Endpoints",
    ],
    isLiveDemoAvailable: false,
    isRepoPublic: false,
    previewImage: "/projects/whatsapp.png",
  },
];

export const educationData: EducationItem[] = [
  {
    degree: "Bachelor of Engineering (B.E.)",
    field: "Computer Science (IoT, CS, BT)",
    institution: "M. H. Saboo Siddik College of Engineering",
    university: "Mumbai University",
    period: "2023 – 2026",
    score: "9.08",
    scoreLabel: "CGPA",
    location: "Mumbai, Maharashtra, India",
  },
  {
    degree: "Diploma in Computer Engineering",
    field: "Computer Engineering",
    institution: "St. Xavier Technical Institute",
    university: "Autonomous / MSBTE",
    period: "2020 – 2023",
    score: "84.34%",
    scoreLabel: "Percentage",
    location: "Mumbai, Maharashtra, India",
  },
];

export const certificationsData: CertificationItem[] = [
  {
    title: "AWS Academy Graduate — Cloud Security Foundations",
    issuer: "Amazon Web Services (AWS) Academy",
    duration: "20 hours",
    issueDate: "September 2026",
    credentialUrl: "https://www.credly.com/go/IIE696MX",
    badgeName: "AWS Cloud Security",
  },
  {
    title: "AWS Academy Graduate — Cloud Foundations",
    issuer: "Amazon Web Services (AWS) Academy",
    duration: "20 hours",
    issueDate: "September 2026",
    credentialUrl: "https://www.credly.com/go/zl2o1M3U",
    badgeName: "AWS Cloud Foundations",
  },
];
