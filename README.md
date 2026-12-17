<<<<<<< HEAD
# Jaghralla_Group
=======
# Jaghrala Group — Corporate Real Estate & Infrastructure Website

Production corporate web platform for **Jaghrala Group** (Real Estate & Infrastructure Development, Mumbai & Maharashtra, India — Est. 1971).

## Technology Stack

- **Frontend:** React 18, TypeScript, Vite 6, Tailwind CSS v4
- **Routing & SEO:** React Router v7, custom per-route meta/OG/JSON-LD manager (`src/utils/seo.ts`)
- **Motion:** GSAP + ScrollTrigger (hero parallax, timeline progress rule), Framer Motion (editorial reveals, portfolio filter layout transitions, lightbox)
- **Forms & Validation:** React Hook Form, Zod (client + server validation), Lucide React icons
- **Backend Enquiry API:** Shared Node/serverless handler (`server/enquiryHandler.ts`) mounted in Vite dev/preview (`vite-plugin-enquiry-api.ts`), standalone Node server (`server/index.ts`), and serverless entrypoint (`api/enquiry.ts`), supporting SMTP (`nodemailer`) or Resend API.

## Project Structure

```text
├── api/
│   └── enquiry.ts                 # Serverless handler for /api/enquiry
├── docs/
│   ├── asset-mapping.md           # Inventory and provenance of all visual/brand assets
│   └── content-verification.md    # Verified facts vs. pending client confirmations
├── public/
│   ├── assets/
│   │   ├── architecture/          # Generic illustrative architectural hero visual
│   │   ├── favicon/               # Minimal geometric AA monogram favicon
│   │   ├── logo/                  # Original supplied Logo.png preserved unmodified
│   │   └── projects/              # 12 official project visuals extracted from company PDF
│   ├── robots.txt
│   └── sitemap.xml
├── server/
│   ├── enquiryHandler.ts          # Zod validation, honeypot, rate limiter, SMTP/Resend dispatch
│   └── index.ts                   # Standalone production server (serves dist/ + /api/*)
├── src/
│   ├── components/
│   │   ├── forms/                 # EnquiryForm.tsx
│   │   ├── layout/                # Footer.tsx, Layout.tsx
│   │   ├── navigation/            # Header.tsx
│   │   ├── projects/              # ProjectCard.tsx, LightboxModal.tsx
│   │   └── ui/                    # BrandMark, PageBanner, Reveal, SectionHeader, SeoHead
│   ├── data/
│   │   ├── company.ts             # Verified company profile, milestones, leadership, values
│   │   └── projects.ts            # Typed portfolio of all 11 documented developments
│   ├── pages/                     # Home, About, Legacy, Leadership, Vision, Expertise, Projects, Details, Contact, Legal
│   ├── sections/                  # Modular homepage editorial & architectural sections
│   ├── styles/tokens.css          # CSS custom property design system tokens
│   ├── types/index.ts             # Domain TypeScript interfaces
│   └── utils/seo.ts               # Dynamic metadata, canonicals, and verified Organization schema
├── .env.example                   # Required environment variables template
├── vite-plugin-enquiry-api.ts     # Dev/preview API middleware
└── vite.config.ts
```

## Local Setup & Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` (optional for UI preview; required to activate live enquiry email delivery):
   ```bash
   cp .env.example .env
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Type-check and build for production:
   ```bash
   npm run typecheck
   npm run build
   ```

## Enabling Live Enquiry Email Delivery

Populate the following server environment variables in `.env` (or your hosting provider's dashboard):

- `ENQUIRY_EMAIL_PROVIDER`: `smtp` or `resend`
- `ENQUIRY_RECIPIENT_EMAIL`: Verified Jaghrala Group inbox to receive enquiries
- `ENQUIRY_FROM_EMAIL`: Verified sender address
- If using SMTP: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`
- If using Resend: `RESEND_API_KEY`

Without these credentials, `/api/enquiry` remains safely disabled (`HTTP 503 SERVICE_UNCONFIGURED`) and the contact form communicates that configuration is pending rather than simulating a sent email.

## Production Deployment

### Option A: Node Server (Serves SPA + `/api/enquiry`)
```bash
npm run build
npm run start
```
Defaults to `PORT=4173` (configurable via environment variable).

### Option B: Vercel / Serverless Platform
- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Serverless function `/api/enquiry` is provided in `api/enquiry.ts`. Add a `vercel.json` SPA rewrite (`/(.*) -> /index.html` excluding `/api/(.*)`) if deploying directly to Vercel, and configure the environment variables in Project Settings.
>>>>>>> 32facdb (Initial commit)
