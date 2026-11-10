# Mohd Umair Anwar Ansari — Premium Full Stack Developer Portfolio

A production-ready, dark-themed personal portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Motion**. Designed to position **Mohd Umair Anwar Ansari** as a strong candidate for Full Stack Developer, Software Developer, MERN Stack Developer, and Junior DevOps Engineer roles.

---

## 🚀 Live Preview & Architecture

- **Framework:** Next.js (App Router with Server Components by default)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (Modern Theme Tokens, Dark-first aesthetics)
- **Motion & Interaction:** Motion (`framer-motion`), Smooth Scrolling (`lenis`)
- **Forms & Validation:** React Hook Form + Zod
- **Icons:** Lucide React
- **Deployment Ready:** Vercel & Node.js environments

---

## 📂 Project Structure

```text
profolio-umair/
├── public/
│   ├── images/         # Profile and avatar assets
│   ├── projects/       # Architecture diagrams and preview assets
│   └── resume/         # Resume PDF (Mohd_Umair_Anwar_Ansari_Resume.pdf)
│
├── src/
│   ├── app/
│   │   ├── layout.tsx              # SEO metadata, JSON-LD Structured Data, Fonts
│   │   ├── page.tsx                # Main single-page interactive showcase
│   │   ├── globals.css             # Theme variables, glassmorphism, glowing accents
│   │   ├── sitemap.ts              # Dynamic XML sitemap generator
│   │   ├── robots.ts               # Robots.txt crawler directives
│   │   ├── about/page.tsx          # Dedicated about page
│   │   ├── projects/
│   │   │   ├── page.tsx            # Featured projects archive
│   │   │   └── [slug]/page.tsx     # Deep-dive project case study pages
│   │   ├── experience/page.tsx     # Career timeline & skills view
│   │   ├── contact/page.tsx        # Dedicated contact page
│   │   └── api/
│   │       └── contact/route.ts    # Secure POST contact handler with Zod validation
│   │
│   ├── components/
│   │   ├── layout/                 # Sticky Navbar & Footer
│   │   ├── animations/             # Motion wrappers and entrance transitions
│   │   └── common/                 # Lenis smooth-scroll provider
│   │
│   ├── modules/
│   │   ├── home/                   # Hero, Highlights, About, Skills, Experience, Projects, Education, Github
│   │   └── contact/                # Interactive validated contact form
│   │
│   ├── config/
│   │   └── portfolio.ts            # SINGLE SOURCE OF TRUTH for all data
│   │
│   ├── types/                      # Strictly typed TypeScript interfaces
│   └── lib/                        # Utility functions (cn helper)
│
└── package.json
```

---

## ⚙️ Configuration & Customization (Single Source of Truth)

All personal details, URLs, skills, employment dates, and projects are centralized in:

📁 **`src/config/portfolio.ts`**

You can update any information without touching UI components:

```typescript
export const personalInfo = {
  name: "Umair Ansari",
  fullName: "Mohd Umair Anwar Ansari",
  title: "Full Stack Developer",
  location: { city: "Mumbai", state: "Maharashtra", country: "India" },
  email: "your-email@example.com", // Set your actual email
  phone: "+91 98765 43210",       // Set your phone or remove
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-profile",
  resumePath: "/resume/Mohd_Umair_Anwar_Ansari_Resume.pdf",
  availableForWork: true,
  availabilityStatus: "Available for Full-time Roles & Projects",
};
```

### Updating Projects & Case Studies
Each project entry supports:
- `title`, `tagline`, `category`, `description`
- `problemStatement`, `myContribution`, `technicalImplementation`
- `challengesAndSolutions` (Specific architectural challenges and solutions)
- `techStack` (Tags shown on cards and detail pages)
- `liveUrl` (e.g., `https://nageshtouchlab.com`)
- `isLiveDemoAvailable` & `isRepoPublic` flags

---

## 🛠️ Getting Started

### 1. Prerequisites
- Node.js `v18.18+` or `v20+` or `v22+`
- npm, pnpm, or yarn

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser.

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## 🌐 Environment Variables

Create a `.env.local` file in the root directory:

```env
# Optional: Site URL for OpenGraph and Canonical metadata
NEXT_PUBLIC_SITE_URL=https://umairansari.dev

# Optional: Webhook endpoint (Slack/Discord/Zapier/Email relay) for contact form submissions
CONTACT_WEBHOOK_URL=
```

---

## 🚢 Deployment to Vercel

1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "feat: complete production portfolio for Mohd Umair Anwar Ansari"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. Import the repository in [Vercel](https://vercel.com).
3. The Next.js framework preset will be auto-detected.
4. Click **Deploy**.

---

## 📄 License
MIT © Mohd Umair Anwar Ansari
