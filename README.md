# ZYPHORA SATTAR Tech Solutions — Modern Next.js Enterprise Website

[![Next.js](https://img.shields.io/badge/Next.js-14.2.35-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3.1-blue?style=flat&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![CSS Architecture](https://img.shields.io/badge/CSS-Design_Tokens-navy?style=flat)](https://developer.mozilla.org/en-US/docs/Web/CSS)

> **Official Enterprise Application for ZYPHORA SATTAR Tech Solutions — Best Software House in Pakistan.**  
> Successfully migrated from legacy multi-file static HTML/CSS/JavaScript into a scalable, production-grade Next.js App Router application with complete design fidelity, responsive layouts, interactive React components, and zero build errors.

---

## 1. Company & Project Overview

**ZYPHORA SATTAR Tech Solutions** is recognized among the premier software development companies in Pakistan, specializing in high-performance web development, mobile applications, search engine optimization (SEO), workflow automation, UI/UX prototyping, and cloud solutions.

### Migration Goals Achieved:
- **100% Brand & Visual Fidelity:** Extracted and preserved the original navy brand palette (`#2a4b7c`), gold accents (`#f4a261`), red call-to-actions (`#e63946`), typography, glowing logo ring animations, and responsive breakpoints.
- **Preserved Original Assets:** Maintained the genuine company logos (`logo3.png`, `logo2.png`, `logo.png`), team imagery (`ceo.png`, `ceoMessage.png`, `Ahmad.png`, `Bakhtawar.png`, etc.), facility photos, and background hero videos (`background.mp4`, `background 2.mp4`, `AboutHero.mp4`, etc.).
- **Complete Feature Parity Across All 8 Routes:**
  1. `/` — Home (Hero with video, consultation quote form, CEO address, hand-coded benefits, video showcase player, service cards, portfolio preview, team preview, client partners, blog teasers, FAQ, CTA)
  2. `/about` — About Us (Company story, mission & vision, core values, executive leadership bio, full 9-member team grid, modern facilities showcase, animated statistics)
  3. `/services` — Services (Detailed breakdown of 6 core IT services, 6-step engineering process, 3-tier pricing tables, custom consultation triggers)
  4. `/portfolio` — Portfolio (Interactive category filtering, 6+ enterprise case studies, interactive project detail modal dialog, client reviews)
  5. `/blog` — Blog (Live Hashnode GraphQL API query with fallback posts, metadata, reading time, direct article links)
  6. `/gallery` — Gallery (Categorized workspace/office/events gallery with zoomable lightbox modal, keyboard navigation `Esc`/`Left`/`Right`, image counters)
  7. `/careers` — Careers (Perks & benefits, active engineering openings, interactive job application modal with resume upload, hiring pipeline, employee testimonials)
  8. `/contact` — Contact (Interactive inquiry form with real-time character limit counter, direct contact cards, Google Maps embed for Islamabad F-10 Markaz, social media links)
  9. `/privacy-policy` & `/terms` — Legal compliance and engagement standards.

---

## 2. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | Next.js 14 (App Router) | Server-Side Rendering (SSR), Static Site Generation (SSG), Edge Routing |
| **Language** | TypeScript 5.6 | Strict type-safety, interface contracts, autocomplete |
| **UI Library** | React 18.3.1 | Declarative component architecture, custom hooks |
| **Animation & Interactions** | Framer Motion & CSS3 Keyframes | Smooth entry transitions, hover lifts, glow rings, floating actions |
| **Icons** | Font Awesome 6 Pro & Lucide React | Pixel-perfect icon parity with original HTML templates |
| **Form Delight** | Canvas-Confetti | Interactive user feedback upon successful form submission |
| **Styling** | Modern CSS Design Tokens | Centralized CSS custom properties, responsive media queries |
| **Data Service** | Hashnode GraphQL API | Dynamic blog post retrieval with fallback caching |

---

## 3. Project Directory Structure

```text
zyphora-sattar-tech-solution/
├── public/                     # Static media assets
│   ├── images/                 # Team, facility, and portfolio photos
│   ├── logos/                  # Official company brand logos (logo.png, logo2.png, logo3.png)
│   ├── videos/                 # Background and showcase MP4 video files
│   ├── background.mp4          # Hero video stream
│   ├── background 2.mp4        # Secondary video loop
│   ├── ceo.png                 # Founder & CEO portrait
│   ├── ceoMessage.png          # CEO signature address card
│   └── logo3.png               # Primary brand emblem & favicon
├── src/
│   ├── app/                    # Next.js App Router routes
│   │   ├── layout.tsx          # Root layout (Metadata, Schema JSON-LD, Nav, Footer, Modals)
│   │   ├── page.tsx            # Home page (12 complete sections)
│   │   ├── globals.css         # Complete CSS design system (~265 KB verified styles)
│   │   ├── about/page.tsx      # About Us route
│   │   ├── services/page.tsx   # Services & pricing route
│   │   ├── portfolio/page.tsx  # Interactive portfolio route
│   │   ├── blog/page.tsx       # Live Hashnode blog route
│   │   ├── gallery/page.tsx    # Gallery with full-screen lightbox modal
│   │   ├── careers/page.tsx    # Careers with job application modal
│   │   ├── contact/page.tsx    # Contact route with character-counted form & map
│   │   ├── privacy-policy/page.tsx # Privacy policy
│   │   └── terms/page.tsx      # Terms of service
│   ├── components/             # Reusable modular UI components
│   │   ├── layout/
│   │   │   ├── HeaderTop.tsx   # Contact bar with phone, email, hours, location, socials
│   │   │   ├── Navbar.tsx      # Sticky glass navigation with animated logo ring & mobile menu
│   │   │   └── Footer.tsx      # Full footer with quick links, services, contact, copyright
│   │   ├── forms/
│   │   │   ├── CallbackForm.tsx       # Home hero quick consultation quote form
│   │   │   ├── ContactForm.tsx        # Contact page inquiry form with character count
│   │   │   └── JobApplicationForm.tsx # Careers modal application form with file upload
│   │   └── ui/
│   │       ├── FloatingActions.tsx    # Floating Call, WhatsApp & Back-to-Top buttons
│   │       ├── CookieConsent.tsx      # LocalStorage persisted cookie preference banner
│   │       ├── FAQAccordion.tsx       # Expandable question-and-answer accordion
│   │       ├── CounterStats.tsx       # IntersectionObserver animated metrics counter
│   │       ├── PortfolioModal.tsx     # Case study zoom modal dialog
│   │       └── LightboxModal.tsx      # Fullscreen gallery photo slider with keyboard support
│   ├── data/
│   │   └── siteData.ts         # Centralized company data, pricing, team, FAQ, projects
│   ├── services/
│   │   └── hashnode.ts         # GraphQL client for Hashnode publication
│   └── types/
│       └── index.ts            # TypeScript interfaces for all business data models
├── .env.example                # Sample environment configuration
├── .gitignore                  # Git ignore rules
├── next.config.mjs             # Next.js optimization configuration
├── package.json                # Project dependencies & scripts
├── tsconfig.json               # TypeScript configuration with @/* path aliases
└── README.md                   # Complete architectural documentation
```

---

## 4. Installation & Setup Instructions

### Prerequisites
- **Node.js**: v18.17.0 or higher (Tested and verified with Node.js v26)
- **npm** (v9+) or **pnpm** (v8+)

### Step 1: Clone or Navigate to Directory
```bash
cd "d:\New folder (2)\New folder (2)\Zyphora Sattar Site\Zyphora Sattar Tech solution"
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Default environment parameters:
```env
NEXT_PUBLIC_SITE_URL=https://www.zyphorasattar.com
NEXT_PUBLIC_COMPANY_NAME="ZYPHORA SATTAR Tech Solutions"
NEXT_PUBLIC_CONTACT_PHONE="+92-335-9476448"
NEXT_PUBLIC_CONTACT_EMAIL="abdulsattar1717asm@gmail.com"
NEXT_PUBLIC_WHATSAPP="https://wa.me/923359476448"
NEXT_PUBLIC_HASHNODE_HOST="zyphorasattarblogs.hashnode.dev"
```

### Step 4: Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 5. Production Build & Deployment

### Compile Production Build
```bash
npm run build
```
The build executes static page generation and type verification. All 13 static pages are optimized and prerendered into `.next/`.

### Launch Production Server
```bash
npm run start
```
Starts the production server at `http://localhost:3000`.

### Deploying to Vercel (Recommended)
1. Push your repository to GitHub / GitLab.
2. Import the repository into [Vercel](https://vercel.com).
3. Vercel automatically detects Next.js, sets the build command to `next build`, and deploys across the global Edge CDN.

### Deploying to Self-Hosted VPS (Docker / PM2)
```bash
# Using PM2
npm run build
pm2 start npm --name "zyphora-website" -- start
```

---

## 6. SEO, Schema Markup & Performance Optimizations

1. **Schema.org Structured Data**: Embedded `LocalBusiness` JSON-LD schema with exact geo-coordinates (`33.6844; 73.0479`), office address in F-10 Markaz Islamabad, service offerings, and official social media profile links.
2. **Metadata & OpenGraph**: Configured dynamic metadata with canonical URLs, Twitter Summary Large Image cards, and Pakistan geo tags (`PK-IS`).
3. **Core Web Vitals Optimization**:
   - Zero layout shift (CLS) through fixed aspect ratios on video and images.
   - Smooth CSS keyframe animations offloaded to GPU composite layers.
   - Passive scroll listeners for sticky navbar transitions and back-to-top triggers.
   - Fallback caching for blog GraphQL requests to prevent page blocking.

---

## 7. Form Handling & Backend Connection Notes

All contact and quote forms currently validate user input, provide loading states, and display confirmation toasts with confetti delight. To connect to an email dispatching backend (e.g. Resend, SendGrid, Formspree, or custom Node/Express endpoint), simply configure the `FORM_SUBMIT_ENDPOINT` variable in `.env.local` and connect `fetch()` in:
- `src/components/forms/CallbackForm.tsx`
- `src/components/forms/ContactForm.tsx`
- `src/components/forms/JobApplicationForm.tsx`

---

## 8. Verified Verification Summary

| Check | Result | Details |
|---|---|---|
| **Production Build** | `✓ Passed` | 13/13 static routes generated without error |
| **TypeScript Typecheck** | `✓ Passed` | Strict type mode with zero errors |
| **Asset Preservation** | `✓ Passed` | All logos, photos, and videos preserved in `public/` |
| **Brand Color Fidelity** | `✓ Passed` | Navy `#2a4b7c`, Gold `#f4a261`, Dark `#1e2b3a` |
| **Mobile Responsiveness** | `✓ Passed` | Drawer menu, responsive grid cards, flexible hero |
| **Interactive Modals** | `✓ Passed` | Lightbox, Portfolio Detail, and Job Application modals |

---

© 2020-2026 **ZYPHORA SATTAR Tech Solutions** — Best Software House in Pakistan. All Rights Reserved.
