# Project Status Audit

Audit date: 2026-12-22
Branch at audit: `chore/astro-audit-port`
Scope: project audit and baseline stabilization; no UI redesign or framework migration.

## 1. Project overview

**Stack and resolved direct versions:** Next.js 16.1.1 (App Router, Turbopack in the saved build), React/React DOM 19.2.3, TypeScript 5.9.3, Tailwind CSS 4.1.18, `@tailwindcss/typography` 0.5.19, `@tailwindcss/postcss` 4.1.18, `next-mdx-remote` 5.0.0, `gray-matter` 4.0.3, Zod 4.2.1, Framer Motion 12.23.26, Lucide React 0.562.0, `clsx` 2.1.1, and `tailwind-merge` 3.4.0. Tooling: ESLint 9.39.2 and `eslint-config-next` 16.1.1. The installed Next package requires Node >=20.9.0; the inspected environment is Node 22.20.0 / npm 10.9.3. Astro is not a dependency.

**Structure:** `app/` contains the site shell and routes; `components/` contains shared layout, UI, and career components; `content/` contains frontmatter/MDX collections for careers, departments, events, insights, landing sections, publications, services, and work; `lib/content/` loads and validates that content; `public/` contains brand images and starter assets; `.context/` contains two content/setup reference documents. Root configuration includes `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, and `DEPLOYMENT.md`.

This is a content-driven marketing site with server-rendered/static Next pages, MDX-backed collections, and a small set of client components. Existing routes cover the home page, about, careers, contact, departments, insights, privacy, services, and work, including dynamic detail routes. There are no `app/api` route files or first-party server actions in the inspected tree. Contact uses a clearly labeled `mailto:` handoff; career applications use externally hosted application links (currently Tally). The unused in-project career form that simulated submission success has been removed.

**Routes found:** `/`, `/about`, `/careers`, `/careers/[slug]`, `/contact`, `/departments`, `/departments/[slug]`, `/insights`, `/insights/[slug]`, `/privacy`, `/services`, `/services/[slug]`, `/work`, and `/work/[slug]`. No API endpoints were found. `/leadership` and `/terms` have no corresponding route; their dead links were removed pending a company decision about adding real pages. Events, publications, and landing-section content exist but have no matching page routes; whether that is intentional is unverified.

**Environment/secrets:** No application `process.env`/`NEXT_PUBLIC_*` references or root `.env*` files were found. No obvious credential material was identified in the inspected application sources. This is a source scan, not a complete security assessment; deployment secrets and external form-provider handling remain unverified.

## 2. Build & Git snapshot

- `build_error.txt` is a stale log from 2026-03-10. It records a prerender failure on `/careers/product-designer`, a slug absent from current career content. The current tree has three career slugs; production builds completed successfully and generated all 28 static pages. No server/client boundary fix was necessary for the current routes.
- Current checks: `npm run lint` passes without errors or warnings; `npx tsc --noEmit` passes; `npm run build` passes and generates all 28 static pages. No packages were installed.
- This report and the stabilization changes were uncommitted on `chore/astro-audit-port` at the time of this checkpoint.
- Recent commits (`git log -n 10 --oneline`):
  - `531f793` first commit
  - `51a698f` Rename full-stack-builder.mdt to full-stack-builder.mdx
  - `28f64fe` Change job status to open and publish live the builder job application url
  - `faafc38` chor: disabled fullstack openning
  - `e85574f` chore: added office assistant application
  - `34297dd` chor: added Junior Inventor adverts
  - `25e602f` chore: --
  - `bf02375` chor: temporarily disabled internal form
  - `8cf5b9f` fix: logo naming
  - `58e5396` chore: logo and brands included

## 3. Completion estimate

**Frontend: 70% | Backend: 5% | Overall: 45%.** Route and component scaffolding is substantial and the lint/type/build baseline is green, but multiple content collections remain placeholders and there is effectively no first-party backend.

## 4. DONE

| Feature | Frontend | Backend | Notes |
|---|---|---|---|
| Site shell and navigation | Present | N/A | Shared layout, header, footer, loading, and not-found UI are present. Mobile menu is not implemented. |
| Main marketing routes | Present | N/A | Home, about, contact, careers, departments, insights, privacy, services, and work pages exist. |
| Content-driven detail pages | Present | N/A | MDX/frontmatter loaders, Zod schemas, and dynamic pages are implemented for careers, departments, insights, services, and work. |
| Contact pathway | Form UI present | No first-party processing | Form opens a clearly labeled email draft; the visitor must send it from their email client. Email, WhatsApp, and address are also displayed. |
| Career application links | Present | External service only | Career CTAs link to Tally and identify the provider; submissions are processed outside this repository. |
| Deployment configuration | Present | N/A | Standalone output and aaPanel guidance exist; the guide now states Next.js 16.1.1's Node >=20.9.0 requirement. |

## 5. REMAINING

### High
- [ ] Replace placeholder copy, results, client names, images, and dead example URLs in published service, department, insight, work, event, and publication content.

### Medium
- [ ] Decide whether contact should be a true server-side submission or explicitly remain an email-client handoff; align the privacy statement with actual data collection and external processors.
- [ ] Confirm the privacy contact inbox is monitored and whether real Terms or Leadership pages should be added.
- [ ] Review unconsumed event/publication/landing-section content and decide whether to implement routes/sections or treat these as unused starter content.

### Low
- [ ] Consolidate or remove unused imports/components and starter assets after confirming they are not needed.
- [ ] Add a small automated check for route links and content placeholders as part of the chosen quality gate.

## 6. ISSUES

| Severity (Critical/High/Medium/Low) | Location (file:line) | Problem | Suggested fix |
|---|---|---|---|
| Low | `build_error.txt:12-20` | Historical build log reports a career prerender failure for a slug absent from current content; current production builds pass. | Replace or annotate the stale log if it is retained as an operational reference. |
| Medium | `app/contact/ContactForm.tsx:15`; `app/careers/[slug]/page.tsx:68`; `components/careers/apply-button.tsx:5` | Contact relies on the visitor sending a `mailto:` draft, and career applications are processed by an external provider; neither flow has first-party submission handling. | Confirm these external handoffs and privacy disclosures meet company requirements; add a backend only if first-party processing is required. |
| Low | `app/privacy/page.tsx:26` | Privacy contact now uses the existing `info@thenudgehub.com` address, but inbox ownership/monitoring cannot be verified from source. | Confirm the address is monitored for privacy inquiries. |
| Low | `app/careers/[slug]/page.tsx:1`; `components/careers/apply-button.tsx:5` | Career pages have no local application form; applications use external links. | No code change required unless the company decides to support first-party applications. |
| Medium | `content/insights/post-01.mdx:10`; `content/work/placeholder-01.mdx:16`; `content/services/product-venture-development.mdx:25`; `content/departments/lab.mdx:47` | Published content includes explicit placeholder text; other work, service, department, publication, and event entries contain similar placeholders or example URLs. | Replace with approved content/assets or keep unpublished until complete. |
| Low | `.context/content-starter-pack.tx:1`; `.context/drop-in-starter-files.txt:1`; `app/page.tsx:1` | The two `.context` starter references are 444 and 375 lines; the home route is 252 lines. These are the largest text/code files identified, but they are not proven dead; the context files appear to be reference material. | Keep reference material if useful; only split/remove after confirming ownership and usage. Consider extracting home sections if ongoing edits make the route difficult to maintain. |

**Dead/oversized file review:** The unused 137-line career application form (which simulated success) was removed; the careers route no longer contains its commented-out mount. No unusually large executable source file was identified beyond the 252-line home page and 145-line content loader. The two large `.context` files are starter/reference documents, not runtime code. Content in `events/`, `publications/`, and `landing-sections/` is not currently represented by matching routes or a visible content-driven section; intended future use is **unverified**. No API route files were found.

**Security/secret review:** No committed `.env*` file, application environment-variable reference, or obvious credential was found in the inspected source. This does not verify deployment secrets, provider-side Tally settings, or privacy/compliance of external processing. No exploitable vulnerability was confirmed in this limited audit.

## 7. Recommended next 5 steps

1. **Keep Next.js for now.** The current Next.js 16.1.1 app passes lint, type-check, and production build; no migration or UI redesign is needed to establish this baseline.
2. Replace remaining placeholder content and example assets with approved material before treating those pages as production-complete.
3. Confirm whether the company wants real Terms and Leadership pages; their broken links have been removed in the meantime.
4. Confirm the privacy inbox and external Tally processing/privacy requirements; implement first-party form handling only if required.
5. Reconsider Astro only if explicit hosting/performance requirements justify migration. The existing Next.js app is already building successfully; a migration would require parity planning for MDX, routes, interactions, forms, and deployment.
