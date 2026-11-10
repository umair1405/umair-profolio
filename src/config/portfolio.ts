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
    "MERN Stack Developer",
    "Software Developer",
    "SaaS Application Developer",
  ],
  bio: "Full Stack Developer specializing in building scalable web applications, SaaS platforms, and reliable backend systems using modern technologies.",
  aboutText: [
    "I am a passionate Full Stack Developer based in Mumbai, India, with hands-on experience designing and engineering robust web applications and cloud-connected systems. My focus is on turning real-world business requirements into clean, scalable, and maintainable software.",
    "Over my journey, I have contributed to 10+ live full-stack applications at Stew Digital Solutions Pvt. Ltd., spanning SaaS platforms, admin dashboards, enterprise testing workflows, and client-facing web portals. My work covers the complete engineering lifecycle — from crafting fluid, responsive interfaces with React.js and Next.js to architecting resilient REST APIs, relational and NoSQL database schemas, and cloud deployment pipelines on AWS.",
    "I hold a strong academic foundation with a Bachelor of Engineering in Computer Science (CGPA 9.08) and a Diploma in Engineering (84.34%). Driven by curiosity and engineering rigor, I continuously deepen my knowledge across cloud infrastructure, containerization, and modern software architectures.",
  ],
  location: {
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
  },
  // Replace these placeholders with your actual contact handles
  email: "umairansari.dev@example.com", // EDITABLE: Set your real email address
  phone: "+91 98765 43210", // EDITABLE: Set your phone number or leave blank if private
  github: "https://github.com/", // EDITABLE: e.g. https://github.com/your-username
  githubUsername: "umair-ansari", // EDITABLE: Your GitHub username
  linkedin: "https://linkedin.com/in/", // EDITABLE: e.g. https://linkedin.com/in/your-profile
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
    description: "Contributed to production applications, SaaS tools, and client platforms.",
  },
  {
    label: "Full Stack Engineering",
    value: 100,
    suffix: "%",
    description: "Complete lifecycle coverage: frontend, APIs, databases, auth & deployments.",
  },
  {
    label: "Academic Excellence",
    value: 9.08,
    prefix: "",
    suffix: " CGPA",
    description: "Bachelor of Engineering in Computer Science, Mumbai University.",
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
    category: "Backend & APIs",
    proficiencyLevel: "Experienced With",
    description: "Designing structured REST APIs, micro-services, and enterprise middleware.",
    skills: [
      { name: "Node.js", proficiency: "experienced" },
      { name: "Express.js", proficiency: "experienced" },
      { name: "REST APIs", proficiency: "experienced" },
      { name: "Authentication & Authorization (JWT, Session, RBAC)", proficiency: "experienced" },
      { name: "Payment Gateway Integration", proficiency: "hands-on" },
      { name: "File & Media Uploads (AWS S3)", proficiency: "experienced" },
    ],
  },
  {
    category: "Databases & Storage",
    proficiencyLevel: "Hands-on Experience",
    description: "Schema modeling, query optimization, indexing, and data integrity.",
    skills: [
      { name: "MongoDB", proficiency: "experienced" },
      { name: "PostgreSQL", proficiency: "hands-on" },
      { name: "Redis", proficiency: "familiar" },
    ],
  },
  {
    category: "Cloud, DevOps & Workflows",
    proficiencyLevel: "Hands-on Experience",
    description: "Cloud hosting, containerization basics, version control, and CI/CD pipelines.",
    skills: [
      { name: "AWS EC2", proficiency: "hands-on" },
      { name: "AWS S3", proficiency: "experienced" },
      { name: "Docker", proficiency: "familiar" },
      { name: "Kubernetes", proficiency: "familiar" },
      { name: "Jenkins", proficiency: "familiar" },
      { name: "CI/CD Fundamentals", proficiency: "hands-on" },
      { name: "Git & GitHub Workflows", proficiency: "experienced" },
      { name: "Vercel Deployment", proficiency: "experienced" },
    ],
  },
  {
    category: "Developer Tools",
    proficiencyLevel: "Experienced With",
    description: "Day-to-day development, debugging, API testing, and collaboration tools.",
    skills: [
      { name: "Postman", proficiency: "experienced" },
      { name: "VS Code", proficiency: "experienced" },
      { name: "Git CLI", proficiency: "experienced" },
      { name: "npm / pnpm", proficiency: "experienced" },
    ],
  },
];

export const experienceData: ExperienceItem[] = [
  {
    id: "stew-digital-solutions",
    role: "Full Stack Developer",
    company: "Stew Digital Solutions Pvt. Ltd.",
    companyUrl: undefined, // Editable if company website is public
    location: "Mumbai, India",
    period: {
      start: "2023", // EDITABLE: Update with exact start month/year
      end: "Present", // EDITABLE: Update if needed
      isCurrent: true,
    },
    summary:
      "Engineered, tested, and shipped responsive client applications, SaaS management dashboards, and robust backend micro-services across 10+ live full-stack projects.",
    responsibilities: [
      "Architected and developed modular frontend user interfaces using React.js and Next.js with Tailwind CSS, ensuring high cross-device responsiveness and fast load times.",
      "Engineered backend microservices and RESTful API endpoints using Node.js and Express.js to process business workflows and data transactions.",
      "Implemented relational and NoSQL database schemas in PostgreSQL and MongoDB, creating indexed queries and data validation layers.",
      "Implemented secure authentication and role-based access control (RBAC) across multi-tenant admin dashboards and customer portals.",
      "Integrated secure payment gateways with webhooks for automated order and billing processing.",
      "Implemented AWS S3 cloud storage for high-availability file, document, and image uploads with signed URLs.",
      "Managed application deployments on AWS EC2 virtual machines and Vercel edge networks, handling domain routing, reverse proxies, and production monitoring.",
      "Maintained version control and collaborative feature branches using Git, performing code reviews, debugging, and continuous performance tuning.",
    ],
    keyAchievements: [
      "Contributed to the engineering and delivery of 10+ live full-stack client and SaaS projects.",
      "Built resilient backend architecture for enterprise testing and communication tools.",
      "Streamlined media delivery by implementing direct S3 multipart and signed upload pipelines.",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "AWS S3",
      "AWS EC2",
      "Vercel",
      "Tailwind CSS",
      "Git",
    ],
  },
];

export const projectsData: ProjectDetail[] = [
  {
    id: "lms-platform",
    slug: "learning-management-system",
    title: "LMS — Learning Management System",
    tagline: "Comprehensive educational platform with role-based dashboards, course delivery, and student progress tracking.",
    category: "Full Stack",
    featured: true,
    description:
      "A complete full-stack Learning Management System engineered to power online education, instructor curriculum management, student course enrollment, and administrative oversight.",
    problemStatement:
      "Traditional educational workflows often struggle with disorganized student enrollment, lack of centralized content delivery, and tedious manual tracking of course progression and assignment submissions.",
    myContribution:
      "Engineered the full application stack: designed responsive student and instructor interfaces in React/Next.js, structured the Node.js/Express.js REST API layer, designed MongoDB schemas for courses and enrollments, and implemented secure JWT authentication with role-based permission tiers (Admin, Instructor, Student).",
    technicalImplementation: [
      "Built dynamic course catalog with category filters, search indexing, and pagination.",
      "Implemented role-based access control (RBAC) separating administrative controls, instructor content authoring, and student learning views.",
      "Designed secure authentication flow featuring encrypted password hashing, session tokens, and route middleware guards.",
      "Integrated AWS S3 for uploading course videos, supplementary PDFs, and user profile media.",
      "Built real-time student progress tracking storing lesson completion states in MongoDB collections.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Handling structured file uploads for course materials without degrading API response times.",
        solution: "Implemented secure pre-signed AWS S3 upload workflows that allow clients to upload directly to S3 while backend only validates metadata.",
      },
      {
        challenge: "Differentiating dashboard privileges cleanly between admins, instructors, and enrolled students.",
        solution: "Implemented a granular middleware authorization layer in Express that verifies JWT claims against hierarchical endpoint permission requirements.",
      },
    ],
    techStack: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB", "AWS S3", "Tailwind CSS", "JWT Auth"],
    keyFeatures: [
      "Role-Based Access Control (Admin, Instructor, Student)",
      "Interactive Course Player & Curriculum Explorer",
      "S3 Media Uploads for Video Lectures & Documents",
      "Course Progress & Lesson Completion Tracking",
      "Admin Analytics Dashboard for Enrollments",
    ],
    isLiveDemoAvailable: false,
    isRepoPublic: false,
    previewImage: "/projects/lms.png",
  },
  {
    id: "gold-testing-saas",
    slug: "gold-testing-saas",
    title: "Gold Testing SaaS Application",
    tagline: "Industrial-grade SaaS platform automating metallurgical testing logs, purity calculation workflows, and verified certification generation.",
    category: "SaaS Application",
    featured: true,
    description:
      "A specialized business-oriented SaaS application designed for gold testing laboratories and assay centers to digitize test samples, automate density and purity calculations, and produce tamper-evident assay certificates.",
    problemStatement:
      "Testing laboratories often rely on paper logs and manual calculator entries, leading to human calculation errors, mismanaged sample records, and slow report generation for jewelry merchants.",
    myContribution:
      "Led full-stack feature development: built reactive data-entry interfaces for technicians, programmed automated purity formula calculators, engineered backend relational data pipelines in PostgreSQL, and built certificate generation workflows.",
    technicalImplementation: [
      "Engineered real-time formula computation engines calculating karat purity and density based on weight-in-air and weight-in-water inputs.",
      "Designed PostgreSQL relational schemas with foreign key constraints ensuring complete audit trails from sample receipt to final certification.",
      "Implemented multi-tenant organization boundaries allowing distinct lab branches to manage their respective technicians and records securely.",
      "Built automated printable report generators with unique QR codes for verifiable digital certification.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Ensuring zero precision loss when calculating chemical purity percentages.",
        solution: "Implemented exact decimal arithmetic handling in both frontend validation and backend computing functions to prevent floating-point inaccuracies.",
      },
      {
        challenge: "Generating rapid audit logs for regulatory compliance without slowing transactional queries.",
        solution: "Structured relational indexing on lab branch IDs, timestamp ranges, and sample IDs, keeping certificate lookups sub-millisecond.",
      },
    ],
    techStack: ["React.js", "Next.js", "Node.js", "Express.js", "PostgreSQL", "Tailwind CSS", "REST APIs"],
    keyFeatures: [
      "Automated Karat & Purity Calculation Engine",
      "Sample Receipt to Certificate Audit Workflow",
      "Multi-Tenant Lab Administration & Branch Support",
      "Printable Verifiable Certificate Generation with QR Verification",
      "Daily Testing Volume & Revenue Metrics Dashboard",
    ],
    isLiveDemoAvailable: false,
    isRepoPublic: false,
    previewImage: "/projects/gold-testing.png",
  },
  {
    id: "nagesh-touch-lab",
    slug: "nagesh-touch-lab",
    title: "Nagesh Touch Lab",
    tagline: "Production backend architecture and data systems powering a live commercial testing laboratory portal.",
    category: "Backend / API",
    featured: true,
    description:
      "A live commercial web application and backend platform for Nagesh Touch Lab, providing laboratory service catalogs, digital customer verification, and secure inquiry workflows.",
    problemStatement:
      "A physical assaying laboratory needed a dependable online presence that allowed customers to verify lab accreditation, view testing service specifications, and submit batch inquiry requests.",
    myContribution:
      "Engineered the backend architecture, REST API services, customer inquiry handling, and production deployment on AWS cloud infrastructure.",
    technicalImplementation: [
      "Architected backend services using Node.js and Express to manage inquiry forms, customer notifications, and verification endpoints.",
      "Structured MongoDB collections for service categories, operational logs, and customer communications.",
      "Configured secure production hosting with custom domain DNS, SSL certificates, and reverse proxying on AWS EC2.",
      "Integrated email notification pipelines ensuring laboratory technicians receive instant alerts upon new customer requests.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Preventing form spam and malicious requests on publicly exposed inquiry endpoints.",
        solution: "Implemented rate limiting, IP throttling, and strict input validation via Express middleware to protect backend services.",
      },
      {
        challenge: "Ensuring 99.9% uptime on a cost-effective cloud configuration.",
        solution: "Set up PM2 process clustering, auto-restart triggers, and log rotation on an AWS EC2 instance.",
      },
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "AWS EC2", "REST APIs", "Nginx", "PM2"],
    keyFeatures: [
      "Production Backend Infrastructure on AWS EC2",
      "Secure Customer Inquiry & Quotation Pipelines",
      "Service Catalog & Lab Verification APIs",
      "Automated Administrative Notification Triggers",
    ],
    liveUrl: "https://nageshtouchlab.com",
    isLiveDemoAvailable: true,
    isRepoPublic: false,
    previewImage: "/projects/nagesh.png",
  },
  {
    id: "whatsapp-broadcast",
    slug: "whatsapp-broadcast-application",
    title: "WhatsApp API / Broadcast Application",
    tagline: "High-throughput messaging and notification management platform built on the WhatsApp Business API.",
    category: "Backend / API",
    featured: true,
    description:
      "An automated messaging and notification dispatch system integrating the official WhatsApp Business Cloud API to manage template-based campaign broadcasts, customer outreach, and delivery status webhooks.",
    problemStatement:
      "Businesses require a reliable method to send structured transactional notifications and promotional announcements to customer contact lists without risking account bans or experiencing message delivery dropped states.",
    myContribution:
      "Engineered the WhatsApp API integration layer, structured contact list segmentation, implemented asynchronous message queuing to respect rate limits, and handled webhook callbacks for delivery and read receipts.",
    technicalImplementation: [
      "Integrated Meta WhatsApp Cloud API with bearer token authentication and dynamic template mapping.",
      "Built message dispatch queues that throttle payloads to comply with WhatsApp Business rate limit tiers.",
      "Created incoming webhook endpoints in Express to capture real-time delivery receipts (sent, delivered, read, failed).",
      "Developed contact management and audience tag grouping stored in MongoDB for targeted broadcasting.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Handling high volumes of concurrent webhook status callbacks from Meta without dropping events.",
        solution: "Engineered idempotent webhook receivers with asynchronous event batching, separating webhook ingestion from reporting queries.",
      },
      {
        challenge: "Dynamic parameter injection into pre-approved message templates.",
        solution: "Created a template parser mapping customer contact variables directly to Meta template component arrays with full schema validation.",
      },
    ],
    techStack: ["Node.js", "Express.js", "WhatsApp Cloud API", "MongoDB", "REST APIs", "Webhooks"],
    keyFeatures: [
      "Meta WhatsApp Cloud API Integration",
      "Automated Template Broadcast Queuing & Throttling",
      "Real-Time Delivery & Read Webhook Listeners",
      "Audience Segmentation & Contact Management",
      "Campaign Delivery Analytics & Status Logs",
    ],
    isLiveDemoAvailable: false,
    isRepoPublic: false,
    previewImage: "/projects/whatsapp.png",
  },
  {
    id: "gym-management",
    slug: "gym-management-system",
    title: "Gym Management System",
    tagline: "Operational management software for fitness centers handling member memberships, attendance logs, and fee tracking.",
    category: "Full Stack",
    featured: false,
    description:
      "A complete fitness facility management software covering daily member check-ins, subscription plan renewals, trainer schedules, and administrative revenue visibility.",
    problemStatement:
      "Gym owners lose substantial revenue due to unmonitored expired memberships, lack of automated check-in logging, and fragmented member record keeping.",
    myContribution:
      "Developed the administrative dashboard, attendance check-in workflow, database models for subscriptions and member profiles, and renewal reminder logic.",
    technicalImplementation: [
      "Constructed a responsive React admin dashboard with real-time membership expiration indicators.",
      "Designed MongoDB data schemas linking member demographics, active subscription plans, payment history, and timestamped attendance records.",
      "Built rapid attendance check-in module with instant membership validity verification.",
      "Implemented role-based permissions preventing unauthorized staff from modifying fee records.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Quickly alerting desk staff when an expired member attempts to check in.",
        solution: "Engineered single-query validity checks that compare current timestamp against active subscription expiry and immediately return status flags.",
      },
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST APIs"],
    keyFeatures: [
      "Member Registration & Profile Management",
      "Rapid Attendance Check-In & Expiration Check",
      "Subscription Renewal & Payment History Tracking",
      "Role-Based Access for Staff & Administrators",
    ],
    isLiveDemoAvailable: false,
    isRepoPublic: false,
    previewImage: "/projects/gym.png",
  },
  {
    id: "ecommerce-platform",
    slug: "modern-ecommerce-platform",
    title: "E-Commerce Platform",
    tagline: "High-performance online storefront with intuitive product discovery, persistent cart state, and streamlined checkout.",
    category: "Frontend / Web",
    featured: false,
    description:
      "A modern, responsive e-commerce application engineered with Next.js and Tailwind CSS featuring dynamic product filtering, client-side cart synchronization, and an optimized checkout flow.",
    problemStatement:
      "Slow-loading mobile e-commerce storefronts lead to high cart abandonment rates and poor user engagement.",
    myContribution:
      "Crafted the complete frontend experience using Next.js App Router and Tailwind CSS, designing fluid layout components, state management for the shopping bag, and responsive search/filtering logic.",
    technicalImplementation: [
      "Built server-rendered product catalog pages for optimal initial load speed and SEO discoverability.",
      "Implemented client-side reactive shopping cart utilizing local storage persistence and optimistic UI updates.",
      "Structured responsive product showcase with interactive image galleries, variant selectors, and inventory indicators.",
      "Styled with modern Tailwind CSS design tokens, smooth hover transitions, and mobile-first layouts.",
    ],
    challengesAndSolutions: [
      {
        challenge: "Preventing cart state synchronization issues across browser tabs.",
        solution: "Implemented synchronized state hooks listening to browser storage events to keep cart counts and totals identical across multiple active windows.",
      },
    ],
    techStack: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "REST APIs"],
    keyFeatures: [
      "Server-Rendered Product Catalog with Dynamic Filters",
      "Persistent Shopping Cart with Instant Quantity Updates",
      "Mobile-First Responsive Layout & Image Carousel",
      "Clean Checkout Step Flow UI with Validation",
    ],
    isLiveDemoAvailable: false,
    isRepoPublic: false,
    previewImage: "/projects/ecommerce.png",
  },
];

export const educationData: EducationItem[] = [
  {
    degree: "Bachelor of Engineering (B.E.)",
    field: "Computer Science",
    institution: "M. H. Saboo Siddik College of Engineering",
    university: "Mumbai University",
    period: "2023 – 2026",
    score: "9.08",
    scoreLabel: "CGPA",
    location: "Mumbai, Maharashtra, India",
  },
  {
    degree: "Diploma in Engineering",
    field: "Computer Engineering / Technology",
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
    issueDate: "September 2026", // Verified as provided
    credentialUrl: undefined, // Editable if digital badge link is available
    badgeName: "AWS Cloud Security",
  },
  {
    title: "AWS Academy Graduate — Cloud Foundations",
    issuer: "Amazon Web Services (AWS) Academy",
    duration: "20 hours",
    issueDate: "September 2026", // Verified as provided
    credentialUrl: undefined, // Editable if digital badge link is available
    badgeName: "AWS Cloud Foundations",
  },
];

