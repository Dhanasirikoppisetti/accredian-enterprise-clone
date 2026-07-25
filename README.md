# Accredian Enterprise Page (Partial Clone)

A recreation of the **Accredian Enterprise Website** ([https://enterprise.accredian.com/](https://enterprise.accredian.com/)) built using **Next.js 16 (App Router)**, **React.js**, **TypeScript**, and **Tailwind CSS v4**.

---

## 🚀 Live Project Links

- **Live Deployed App (Vercel)**: [https://accredian-enterprise-clone-private.vercel.app/](https://accredian-enterprise-clone-private.vercel.app/)
- **GitHub Repository**: [https://github.com/Dhanasirikoppisetti/accredian-enterprise-clone](https://github.com/Dhanasirikoppisetti/accredian-enterprise-clone)

---

## 🎯 Features & Scope

### 1. Complete Landing Page Structure
- **Navbar**: Sticky header with custom vector SVG logo, smooth section navigation anchors (`#solutions`, `#programs`, `#why-accredian`, `#roi-metrics`, `#faq`), mobile menu drawer, and "Book Demo" CTA.
- **Hero Section**: High-impact gradient banner with enterprise statistics (45+ Corporate Clients, 95% Completion Rate, 3.5x ROI), dual action CTAs, and an animated LMS cohort dashboard mockup.
- **Partner & University Ticker**: Infinite scrolling marquee logo ticker featuring premier academic partners (IIT Guwahati, IIM Kozhikode, XLRI, SP Jain, E&ICT Academy) and corporate clients.
- **Core Solutions Grid**: 4 cards highlighting Precision Learning Paths, Skill Gap Diagnostics, Project Sandboxes, and Executive ROI Dashboards.
- **Interactive Program Catalog**: Dynamic category tab filtering (Generative AI & LLMs, Data Science, AI Product Management, Executive Leadership) fetching program data live from `/api/programs`.
- **Enterprise Features & Ecosystem**: SSO/LMS security integrations (Okta, SAML 2.0), 1-on-1 account management, cloud sandbox infrastructure, and co-branded certificates.
- **Interactive ROI Calculator**: Real-time team-size slider estimating annual productivity savings and engineering hours saved.
- **Client Testimonials**: Interactive executive quotes and metrics impact carousel.
- **FAQ Accordion**: Expandable Q&A section with WCAG ARIA accessibility attributes.
- **Footer**: Enterprise solutions, top programs, sales contact details, and copyright bar.

### 2. Bonus Features ⭐
- **Lead Capture Form Modal (`LeadFormModal.tsx`)**: Reusable popup modal triggered by CTA buttons across the page. Includes work email regex validation, required field handling, keyboard `ESC` key listener, backdrop overlay click dismiss, and lead confirmation feedback.
- **Next.js API Routes (`/api/leads`)**: Server-side route handler managing POST lead submissions with field validation, simulated network latency, and JSON storage.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Library**: React 19 (Functional Components + Hooks)
- **Language**: TypeScript (`.tsx` for type-safe JSX)
- **Styling**: Tailwind CSS v4 + Custom Keyframe Animations (`app/globals.css`)
- **Deployment**: Vercel

---

## 💻 Local Setup & Development

### 1. Prerequisites
- Node.js 18.x or higher
- npm / yarn / pnpm

### 2. Installation & Run

```bash
# Clone the repository
git clone https://github.com/Dhanasirikoppisetti/accredian-enterprise-clone.git

# Navigate into project directory
cd accredian-enterprise-clone

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 3. Production Build & Test

```bash
# Test Next.js production build and TypeScript compilation
npm run build

# Start production build locally
npm run start
```

---

## 🤖 AI Usage Explanation (Mandatory Section)

### Where AI Helped:
1. **Content Extraction & Structuring**: Analyzed the reference website to extract enterprise copy, course curriculums, partner institutions, and ROI metrics into structured JSON objects.
2. **Boilerplate Component Scaffolding**: Helped generate initial Next.js 16 App Router component templates and TypeScript interfaces (`LeadSubmission`, `ProgramItem`).
3. **API Route Architecture**: Accelerated setting up initial Next.js route handlers for `/api/leads` and `/api/programs`.

### What Was Modified & Engineered Manually:
1. **Interactive Logic & Custom Hooks**: Manually coded the interactive team-size slider ROI calculator, category program filter switching, and modal open/close lifecycle states.
2. **Hydration & Edge Case Resolution**: Identified and resolved a React SSR/Client hydration mismatch error caused by `toLocaleString()` by standardizing explicit locale formatting (`toLocaleString("en-US")`).
3. **UX Polish & WCAG Accessibility**: Added keyboard `ESC` key listeners, backdrop overlay click dismiss, and proper ARIA accessibility attributes (`aria-expanded`, `aria-controls`, `aria-label`) across all interactive components.
4. **Server Validation & Security**: Enhanced `/api/leads` with work email regex pattern validation, required field sanitization, simulated network latency, and explicit HTTP status codes (201 Created / 400 Bad Request).
5. **Custom Branding & CSS Animations**: Designed vector SVG logos (`/accredian-logo.svg`) and configured custom `@keyframes marquee` animations, glassmorphic backdrop filters, and dark mode styling in `app/globals.css`.

---

## ⚠️ Challenges Faced & Solutions

1. **React Hydration Mismatch**: Numerical calculations rendered as `4,62,500` on Node.js server (Indian locale) vs `462,500` in browser (US locale), triggering a React hydration error. **Solution**: Enforced `toLocaleString("en-US")` for consistent formatting.
2. **Tailwind v4 Setup**: Adapting infinite scrolling keyframes and glassmorphic blur utilities to Next.js 16 and Tailwind v4. **Solution**: Configured `@keyframes marquee` and glassmorphism classes directly under `@layer base` in `app/globals.css`.

---

## 🔮 Future Improvements (If Given 1 More Day)

1. **Persistent Database**: Connect `/api/leads` to PostgreSQL (via Prisma) or MongoDB to permanently store enterprise inquiries.
2. **CRM & Email Webhooks**: Trigger instant email notifications to sales advisors using SendGrid or Resend and sync leads to HubSpot or Salesforce.
3. **Authenticated Admin Portal**: Build an `/admin/leads` view where account managers can search, filter, and export lead submissions to CSV.
4. **PDF Syllabus Viewer**: Allow users to preview and download PDF course brochures directly inside an interactive modal.
