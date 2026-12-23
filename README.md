# Voluntary Health Association of Tripura (VHAT) — Website

Official single-page web application for the **Voluntary Health Association of Tripura (VHAT)**, built with React, TypeScript, and Tailwind CSS.

## Project Structure

- `index.html` — SEO metadata, OpenGraph/Twitter tags, Schema.org `NGO` structured data, and typography (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`).
- `src/index.css` — Tailwind CSS v4 theme configuration, accessible focus rings, and reduced-motion preferences.
- `src/data/siteSettings.ts` — Institutional settings structured after `site-backup.json` (VHAT identity, registration details, contact placeholders, and editorial status notice).
- `src/data/content.ts` — Centralized, strictly typed content extracted verbatim from the VHAT source document (including verified impact figures with reporting periods, JSS Dhalai 18-course table data, SNAC/GarvSe/Shantineer milestones, and information-gap frameworks).
- `src/components/Header.tsx` — Sticky responsive navigation bar with mobile menu.
- `src/components/Footer.tsx` — Multi-column institutional footer with resource/editorial checklist modal.
- `src/components/HomePage.tsx` — Hero, verified Impact at a Glance, Introduction, 7 Focus Area cards, President's Message preview, Inspiration teaser, News & Events, and Partners.
- `src/components/AboutPage.tsx` — Organisation Profile, 6-pillar Approach, full President's Message, Professor Dr. Dilip Kumar Ray biography, and Vision/Mission/Objectives.
- `src/components/FocusAreasPage.tsx` — Interactive tabbed exploration across all 7 Focus Areas, including accordions for Divyangjan programmes and transparent "More information to be added" frameworks for Health, Education, and Care & Protection of Children.
- `src/components/JssCourseTable.tsx` — Searchable, sortable, mobile-scrollable training summary table for JSS Dhalai (2025–26).
- `src/components/ImpactPage.tsx` — Consolidated verified achievements and chronological timeline (1988–2026).
- `src/components/NewsPage.tsx` — Dated observances and field events with category filtering.
- `src/components/ContactPage.tsx` — Validated enquiry form, Get Involved CTAs, and official contact placeholders.

## Local Setup

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

No external API keys are required for this static institutional site.
