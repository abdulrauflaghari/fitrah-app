# Fitrah Academy — Frontend folder structure

Mirror of [fitrah-academy.com](https://www.fitrah-academy.com/) using **Next.js App Router**, **TypeScript**, and **Tailwind CSS**.

```
fitrah-app/
├── public/
│   ├── images/
│   │   ├── branding/       # logo, favicon
│   │   ├── hero/           # home hero
│   │   ├── programs/       # program icons/illustrations
│   │   └── team/           # teacher photos
│   └── icons/
├── src/
│   ├── app/                  # Routes (one folder = one URL)
│   │   ├── layout.tsx        # Root layout, fonts, metadata
│   │   ├── page.tsx          # / — Home
│   │   ├── about/page.tsx    # /about
│   │   ├── pricing/page.tsx  # /pricing
│   │   └── contact/page.tsx  # /contact
│   ├── components/
│   │   ├── layout/           # Header, Footer, shared shell
│   │   ├── home/             # Landing page sections
│   │   ├── about/
│   │   ├── pricing/
│   │   ├── contact/
│   │   ├── shared/           # Cross-page blocks (FAQ, headings)
│   │   └── ui/               # Reusable primitives (Button, Card)
│   ├── content/              # Static copy & data (no UI)
│   ├── lib/                  # Helpers (e.g. class names)
│   └── types/                # Shared TypeScript types
└── STRUCTURE.md              # This file
```

## Page → section map

| Route | Site sections to build |
|-------|-------------------------|
| `/` | Hero, Achievements, Why Choose, Programs, Methodology, Testimonial, Pricing preview, FAQ, CTA |
| `/about` | Hero, Purpose/Mission/Vision, Story, Philosophy, Teachers, FAQ |
| `/pricing` | Hero, Plans (duration toggle), What's included, FAQ, CTA |
| `/contact` | Hero, Contact info, Request form |

## Conventions

- **Content** lives in `src/content/*.ts` — components only render.
- **Images** go under `public/images/` and are referenced as `/images/...`.
- **New shared UI** → `src/components/ui/`; **page-specific** → `home/`, `about/`, etc.