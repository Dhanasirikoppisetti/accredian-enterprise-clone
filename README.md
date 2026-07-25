# Accredian Enterprise Landing Page (Partial Clone)

Recreation of the **Accredian Enterprise Website** ([https://enterprise.accredian.com/](https://enterprise.accredian.com/)) built using **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and interactive components.

---

## 🚀 Live Links

- **Live Demo (Vercel)**: [https://accredian-enterprise-clone-private.vercel.app](https://accredian-enterprise-clone-private.vercel.app)
- **GitHub Repository**: [https://github.com/Dhanasirikoppisetti/accredian-enterprise-clone](https://github.com/Dhanasirikoppisetti/accredian-enterprise-clone)
- **Submission Form**: [Google Form Submission Link](https://docs.google.com/forms/d/e/1FAIpQLSeC-GbWRJNCY5ja3nFV8a2G4ChP4Ar_7lMZSmLAtcKRP0oJ2Q/viewform)

---

## 🎯 Features & Scope Built

### 1. Complete Landing Page Sections
- **Header & Navigation**: Sticky header with logo, navigation anchors, mobile drawer menu, and instant CTA trigger.
- **Hero Section**: Dynamic gradient hero with badges, corporate stats (45+ Corporate Clients, 95% Completion Rate, 3.5x ROI), and animated LMS velocity mockup card.
- **University & Enterprise Marquee**: Infinite scrolling logo ticker showcasing partners (IIT Guwahati, IIM Kozhikode, XLRI, SP Jain, E&ICT Academy).
- **Core Enterprise Solutions Grid**: 4 key offerings (Precision Learning Paths, Skill Gap Diagnostics, Project Sandboxes, Executive Dashboards).
- **Interactive Program Catalog**: Category tab switching (GenAI & LLMs, Data Science, AI Product Management, Executive Leadership) connected dynamically to `/api/programs`.
- **Enterprise Features & Ecosystem**: SSO/LMS integrations (Okta, SAML 2.0), 1-on-1 account success, sandbox cloud infrastructure, and co-branded certificates.
- **ROI & Impact Calculator**: Interactive team size slider calculating estimated annual cost savings and engineering hours saved.
- **Client Testimonials**: Interactive testimonial carousel with metrics impact cards.
- **FAQ Accordion**: Expandable Q&A for enterprise L&D leaders.
- **Footer**: Navigation links, social channels, and sales contact details.

### 2. Functional & API Capabilities (Bonus Features Included ⭐)
- **Lead Capture Modal & Consultation Form**: Popup modal triggered by CTAs across the page.
- **API Endpoint (`/api/leads`)**: Next.js App Router Route Handler managing lead validation (name, email, phone, company, team size, program) with error handling, latency simulation, and JSON responses.
- **API Endpoint (`/api/programs`)**: Serves structured enterprise course catalog data with category filtering.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + Custom Keyframe Animations & Glassmorphism
- **Icons & Graphics**: Custom SVG iconography
- **Deployment**: Vercel Ready

---

## 💻 Local Setup & Development

### 1. Prerequisites
- Node.js 18.x or higher
- npm / yarn / pnpm

### 2. Installation Steps

```bash
# Clone the repository
git clone https://github.com/your-username/accredian-enterprise-clone.git

# Navigate into project directory
cd accredian-enterprise-clone

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the live result.

### 3. Build & Production Check

```bash
# Compile TypeScript & Next.js production build
npm run build

# Start production server locally
npm run start
```

---

## 🤖 AI Usage Explanation (Mandatory Section)

### Where AI Assisted Development:
1. **Content Extraction & Copy Structuring**: Analyzed Accredian Enterprise website copy to extract core enterprise value propositions, program descriptions, partner names, and ROI metrics.
2. **Architecture & Component Planning**: Generating the modular component structure (`HeroSection`, `ProgramCatalog`, `RoiMetrics`, `LeadFormModal`, `SolutionsSection`).
3. **Boilerplate API Handlers**: Drafting Next.js App Router route handlers (`/api/leads` and `/api/programs`) with TypeScript type definitions.

### Manual Refinements & Custom Enhancements:
1. **Interactive State Logic**: Manually coded custom React hooks for the dynamic ROI team-size slider calculator, category program filters, and modal submission lifecycle states.
2. **Form Validation & Latency Simulation**: Wrote robust email regex checks and field sanitization in `/api/leads/route.ts` to prevent invalid submissions.
3. **CSS Keyframe Animations & Glassmorphism**: Fine-tuned `@keyframes marquee`, smooth scroll behavior, and glassmorphic card styling in `app/globals.css`.
4. **Responsive Mobile Layout**: Tested and adjusted grid layouts for mobile (375px), tablet (768px), and desktop screen sizes.

---

## 🔮 Future Improvements (With More Time)

1. **Persistent Database Integration**: Connect `/api/leads` to Prisma with PostgreSQL or MongoDB to permanently store enterprise inquiries.
2. **CRM Integration**: Forward lead submissions directly to HubSpot or Salesforce via Webhooks.
3. **Interactive Course Syllabus Preview**: Allow users to download/view PDF syllabus previews directly in a modal viewer.
4. **Admin Dashboard Route**: Create an authenticated `/admin/leads` view for L&D team leads to inspect received enterprise requests.
