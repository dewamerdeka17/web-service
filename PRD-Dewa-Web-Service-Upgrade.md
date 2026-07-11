**PRODUCT REQUIREMENTS DOCUMENT**

Upgrade Dewa Web Service — Visual, Conversion, Trust & Technical Quality

**Repository:** https://github.com/dewamerdeka17/web-service

**Product:** Website jasa pembuatan website untuk UMKM Indonesia

**Owner:** Colean Ladasha / dewamerdeka17

**Version:** 1.0 — 11 July 2026

**Execution:** Implement on a new branch and deliver via pull request

# 1. Executive Summary

Upgrade the existing Dewa Web Service repository into a more distinctive, trustworthy, conversion-focused website without removing its current routes, portfolio demos, pricing, WhatsApp flow, or data-driven architecture. The outcome must feel premium and modern while remaining approachable for Indonesian UMKM customers.

# 2. Goals and Success Criteria

- Create a memorable visual identity instead of a generic blue SaaS template.

- Make the offer, audience, pricing, and next action understandable within the first viewport.

- Increase trust using verifiable evidence, transparent process, real demos, and honest copy.

- Preserve and improve all existing pages, routes, SEO metadata, and WhatsApp contact flows.

- Pass lint, TypeScript, production build, responsive QA, keyboard QA, and Lighthouse-oriented checks.

# 3. Non-Goals

- Do not rebuild the project with another framework or replace Next.js App Router.

- Do not add authentication, payment processing, a CMS, database, or customer dashboard.

- Do not invent customers, testimonials, project counts, revenue, ratings, or performance results.

- Do not delete existing demos or portfolio detail routes.

# 4. Target Audience

| **Audience**               | **Primary need**                    | **Required message**                               |
|----------------------------|-------------------------------------|----------------------------------------------------|
| UMKM / local services      | Look credible and receive inquiries | Professional website, clear price, direct WhatsApp |
| Small shops / sellers      | Show products without complexity    | Mobile-first catalog and simple customer journey   |
| Personal brands / students | Build a professional presence       | Affordable starting point and clear process        |

# 5. Product Positioning

Core promise: “Website yang bekerja keras untuk bisnis kamu.”

Supporting promise: Dewa Web Service creates fast, modern, mobile-first websites that make small businesses easier to trust, understand, and contact.

Tone: confident, honest, youthful, helpful, and direct. Avoid exaggerated agency language and unverified social proof.

# 6. Visual Direction

| **Token**        | **Requirement**                                                               |
|------------------|-------------------------------------------------------------------------------|
| Base             | \#07100D / near-black green, with warm white content sections where needed    |
| Primary accent   | \#B9FF39 electric lime for key actions and status                             |
| Secondary accent | Restrained coral/orange for supporting highlights only                        |
| Typography       | Bold geometric display hierarchy; clean sans-serif body; preserve performance |
| Components       | Dark glass browser mockups, thin borders, 12–24 px radii, generous spacing    |
| Motion           | Subtle fade, float, hover lift; respect prefers-reduced-motion                |

# 7. Homepage Requirements

## 7.1 Navigation

- Sticky, readable navigation with Beranda, Layanan, Paket, Portfolio, FAQ, and Kontak.

- Primary CTA: Konsultasi Gratis, linked to the configured WhatsApp number.

- Mobile menu must lock focus logically, close after selection, and expose correct ARIA state.

## 7.2 Hero

- Headline: “Website yang bekerja keras untuk bisnis kamu.”

- Explain the outcome: credibility, clarity, and easier customer contact—not only aesthetics.

- Primary CTA opens WhatsApp with a useful prefilled message; secondary CTA scrolls to portfolio.

- Show three honest benefit labels: cepat dimuat, mobile-first, SEO-ready.

- Use a CSS/browser-style visual representing a real business website; avoid stock-photo clichés.

- May mention four interactive demos because those routes exist. Do not claim 100+ clients.

## 7.3 Trust and About

- Explain who operates the service, who it serves, how communication works, and what the buyer receives.

- If the owner is comfortable, show name and a professional photo; otherwise use a strong founder statement without a fake portrait.

- Replace fabricated testimonials with clearly labeled demo scenarios, or retain testimonials only when verified by the owner.

## 7.4 Services, Pricing, Portfolio, Process, FAQ

- Keep data-driven components and existing content files as the source of truth.

- Make package differences easy to compare. Keep starting-price “+” notation and state what affects final price.

- Portfolio cards must emphasize live interactive demos and open correct routes.

- Compress the eight-step order flow into four clear phases visually, while preserving details where helpful.

- FAQ must answer domain, hosting, revisions, timeline, payment, ownership, and future updates.

## 7.5 Final CTA and Footer

- Repeat a specific WhatsApp CTA with expectation setting: free consultation, no obligation, typical response window only if verified.

- Footer must show accurate email, WhatsApp, location, social link, and current year.

# 8. Existing Routes That Must Continue Working

| **Route**               | **Acceptance**                           |
|-------------------------|------------------------------------------|
| /                       | Complete upgraded landing page           |
| /portfolio              | Filterable portfolio listing             |
| /portfolio/\[slug\]     | All four project detail pages            |
| /contact                | Accurate contact methods                 |
| /demo/kopi-senja        | Coffee business demo                     |
| /demo/cleanwash-laundry | Laundry demo                             |
| /demo/fixcomp-service   | Laptop service demo                      |
| /demo/tokonesia-mini    | Catalog demo and product routes          |
| /sitemap.xml            | Includes all indexable production routes |

# 9. Functional and Technical Requirements

- Keep Next.js App Router, TypeScript, Tailwind CSS, Lucide React, and Vercel compatibility.

- Use next/image for raster assets where appropriate; set useful alt text and prevent layout shift.

- All external links use safe target/rel behavior. WhatsApp messages must be URL-encoded.

- No horizontal overflow at 320 px. Test common widths: 320, 375, 768, 1024, 1440 px.

- Visible focus states, semantic heading order, keyboard-accessible controls, and sufficient contrast.

- Respect reduced-motion settings. Avoid animation that delays content or interaction.

- Update metadata, Open Graph, canonical URL, sitemap, and README to the current dewawebservice.vercel.app domain.

- Do not expose secrets. Do not add unnecessary dependencies.

# 10. Content Integrity Rules

- Never invent client names, reviews, delivery speed, performance scores, or business outcomes.

- Treat current portfolio pieces as demos unless the owner confirms they are paid client projects.

- Keep contact source centralized in data/site.ts.

- Use Indonesian copy consistently; English may appear only in small visual labels where natural.

# 11. Implementation Plan

1.  Audit the repository, current live site, routes, metadata, components, and reusable data.

2.  Create branch codex/dewa-web-service-upgrade; do not work directly on main.

3.  Establish design tokens and upgrade navigation, hero, trust strip, and first viewport.

4.  Upgrade remaining homepage sections while preserving the data architecture.

5.  Polish portfolio, contact, 404, footer, metadata, and demo navigation consistency.

6.  Run lint, TypeScript/build, interaction checks, responsive screenshots, and accessibility review.

7.  Fix all regressions, update README, commit coherent changes, and open a pull request with screenshots.

# 12. Definition of Done

- npm run lint succeeds with zero errors.

- npm run build succeeds and all current routes are generated.

- No broken internal links, demo links, WhatsApp links, or missing images.

- Desktop and mobile screenshots show no clipping, overlap, or horizontal scroll.

- Hero clearly communicates audience, value, and CTA above the fold.

- No unverified claims remain anywhere in the product.

- Core Web Vitals-conscious implementation: no obvious CLS, oversized assets, or blocking animation.

- Pull request includes summary, test evidence, before/after screenshots, known limitations, and rollback note.

# 13. Pull Request Instructions for Codex

Codex must implement—not only analyze. Work on a new branch, preserve unrelated user changes, and avoid destructive Git commands. Use small coherent commits. The PR description must list files/areas changed, validation results, screenshots, and any content that still requires owner confirmation. Do not merge the PR automatically.

# 14. Owner Inputs to Confirm Before Final Merge

- Whether the three existing testimonials are genuine and approved for publication.

- Whether to publicly display the founder name, age, and/or photo.

- Final Instagram handle, email, WhatsApp number, and preferred response-time promise.

- Whether current prices and revision limits are still commercially accurate.

- Whether the four portfolio entries are demos or real client work.
