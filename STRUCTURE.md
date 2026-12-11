# Fitrah Academy — Frontend structure

Mirror of [fitrah-academy.com](https://www.fitrah-academy.com/) using **Next.js App Router**, **React**, **TypeScript/JSX**, and **Tailwind CSS**.

## Architecture (current)

- **Next.js** owns the real browser URL (`src/app/[[...slug]]/page.tsx` optional catch-all).
- **React Router** (`MemoryRouter` in `src/frontend/App.jsx`) mirrors the Next pathname for page composition and `useParams` (course slugs).
- Marketing UI lives in `src/views/*` and `src/components/*`.
- Demo/CMS-ready copy lives in `src/content/*` (no presentation logic).

Do **not** migrate to Vite. Keep the hybrid router unless a dedicated App Router migration is approved.

```
fitrah-app/
├── public/                 # Static images, icons, SVG
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Fonts, default + Open Graph metadata
│   │   ├── globals.css     # Tailwind + Fitrah CSS imports
│   │   ├── not-found.tsx   # HTTP 404 shell
│   │   └── [[...slug]]/    # Catch-all route + generateMetadata
│   ├── components/
│   │   ├── home/           # Home sections, navbar, footer, WhatsApp
│   │   ├── about/
│   │   ├── courses/        # Course list/detail, Tarbiya, Names of Allah
│   │   ├── pricing/
│   │   ├── contact/
│   │   └── shared/         # FAQ accordion, loading, branded 404, Arabic ayah
│   ├── content/            # Centralized demo data (Strapi-ready)
│   ├── views/              # Page compositions wired by the frontend router
│   ├── frontend/           # Client app loader, RR route map, thin page wrappers
│   ├── lib/                # Path helpers, contact config, utils
│   ├── hooks/
│   ├── styles/             # Fitrah section CSS (home, about, courses, pricing…)
│   └── types/
├── STRUCTURE.md
├── package.json
└── AGENTS.md               # Next.js agent notes for this install
```

## Routes

| Path | View / behavior |
|------|-----------------|
| `/` | `HomeView` |
| `/about` | `AboutView` |
| `/courses` | `CoursesView` |
| `/courses/:slug` | `CourseDetailView` (core, enrichment, Tarbiya, Names of Allah) |
| `/pricing` | `PricingView` |
| `/contact` | `ContactView` (enrollment form) |
| Unknown | Next `notFound()` → branded 404 |

## Content modules (`src/content`)

| File | Data |
|------|------|
| `navigation.ts` | Site config, nav, footer, social |
| `home.ts` | Hero, programs, methodology, testimonials, home pricing preview |
| `about.ts` | About page copy |
| `courses.ts` | Courses hero, features, enrichment |
| `course-catalog.ts` | Unified course slugs for detail routes |
| `tarbiya.ts` | Kids Tarbiya modules/sessions (`isActive`) |
| `names-of-allah.ts` | 18 names sessions |
| `pricing.ts` | Nazra plans, fees pending label, included features |
| `faq.ts` | Shared FAQ items |
| `contact.ts` | Form copy + enrollment field options |
| `site-meta.ts` | Titles / descriptions / Open Graph helpers |
| `index.ts` | Barrel export for CMS wiring later |

## Shared chrome

- **Navbar:** `HomeNavbar` (used in heroes)
- **Footer:** `HomeFooter`
- **WhatsApp:** `WhatsAppFloat` → `getWhatsAppUrl()` from `lib/contact-config.ts`
- **FAQ:** `FaqAccordion`
- **404:** `BrandNotFound`
- **Pricing card (page):** `components/pricing/pricing-card.tsx`
- **Course cards:** `program-course-card`, `enrichment-course-card`

## Development commands

```bash
npm.cmd run dev      # local development
npm.cmd run build    # production build
npm.cmd run start    # serve production build
npm.cmd run lint     # ESLint
```

## Conventions

- Prefer editing **content** files for copy/fees/modules — not JSX strings.
- Images under `public/` as `/images/...`, `/icons/...`, `/svg/...`.
- Mobile-first; reuse Fitrah CSS in `src/styles/`.
- EmailJS uses only `NEXT_PUBLIC_EMAILJS_*` public keys when configured.
- Do not invent fees or contact details; use pending labels.
