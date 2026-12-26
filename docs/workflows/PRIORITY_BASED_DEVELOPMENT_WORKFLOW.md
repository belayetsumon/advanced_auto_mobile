# Priority-Based Development Workflow

Updated: 2026-12-26

Companion to [master workflow](ADVANCED_AUTOMOBILE_WEBSITE_MASTER_DEVELOPMENT_WORKFLOW.md). AGENTS.md remains authoritative. Priority IDs are execution views of existing requirements, not duplicate requirements. React + Vite + TypeScript + Bootstrap 5.3; no Next.js or Tailwind. Approved palette: white, red and black; purple is retired.

## P0 — Foundation
Master mapping: AAM-01–02

- [x] P0-01 — Review AGENTS.md and content
- [ ] P0-02 — Initialize React Vite TypeScript
- [ ] P0-03 — Install Bootstrap 5.3 and Lucide
- [ ] P0-04 — Configure React Router
- [ ] P0-05 — Configure Codespaces
- [ ] P0-06 — Verify live preview port 3000

## P1 — Core website
Master mapping: AAM-03–07

- [ ] P1-01 — Approved brand tokens and typography
- [ ] P1-02 — Header logo navigation
- [ ] P1-03 — Homepage hero and appointment CTA
- [ ] P1-04 — Homepage sections
- [ ] P1-05 — About Us
- [ ] P1-06 — Services overview
- [ ] P1-07 — Why Choose Us
- [ ] P1-08 — Reusable footer

## P2 — Business content
Master mapping: AAM-07–09

- [ ] P2-01 — Ten service categories
- [ ] P2-02 — 25 service items
- [ ] P2-03 — Service detail pages
- [ ] P2-04 — Workshop gallery
- [ ] P2-05 — Verified corporate clients
- [ ] P2-06 — Corporate services section
- [ ] P2-07 — FAQ
- [ ] P2-08 — Verified photos and logos

## P3 — Customer engagement
Master mapping: AAM-09

- [ ] P3-01 — Configurable Google Forms
- [ ] P3-02 — Contact page
- [ ] P3-03 — Verified phone and email links
- [ ] P3-04 — Verified map location
- [ ] P3-05 — Corporate inquiry CTA
- [ ] P3-06 — Verify inquiry workflow

## P4 — Quality and compliance
Master mapping: AAM-10–12

- [ ] P4-01 — Privacy Policy
- [ ] P4-02 — Terms and Conditions
- [ ] P4-03 — SEO metadata sitemap robots
- [ ] P4-04 — Image and performance optimization
- [ ] P4-05 — Responsive verification
- [ ] P4-06 — Accessibility verification
- [ ] P4-07 — Links routes interactions
- [ ] P4-08 — Lint and type-check
- [ ] P4-09 — Production build
- [ ] P4-10 — Owner design review

## P5 — Production release
Master mapping: AAM-13–14

- [ ] P5-01 — Prepare hosting
- [ ] P5-02 — Domain and HTTPS
- [ ] P5-03 — Deploy static dist output
- [ ] P5-04 — Production smoke checks
- [ ] P5-05 — Final acceptance

## Execution rules
One active implementation cursor, currently P4-08/P4-09 (local or Codespaces technical verification). Owner authorizes deferring formal acceptance gates until implementation is complete; record evidence in DEVELOPMENT_PROGRESS.md. Apply accessibility, responsive design and content integrity throughout, not only P4. Use private Codespaces preview and owner feedback from P0 onward. Missing verified content, image permissions, phone, map pin, Google Forms URL or approvals must be recorded as blockers; placeholders may support development but not final acceptance. Corporate inquiries must use approved contact channels, not a custom backend. Do not invent facts. Final acceptance requires all applicable 43 tasks verified; no duplicate counting against master phases.

Initial baseline: 0/43 implementation tasks accepted; documentation exists, implementation and preview pending.

Current progress: 1/43 tasks accepted (documentation review only); see AAM-01 audit. Runtime and owner verification pending.

## Implementation-first update — 2026-12-26
Owner authorizes deferring formal verification until implementation is complete. Acceptance checkboxes remain unchanged. AAM-02 scaffold, AAM-03 styling, AAM-04 shared components, AAM-05 home, AAM-06 company, AAM-07 service catalogue/detail routes, AAM-08 gallery placeholders, AAM-09 contact/FAQ/configurable booking and AAM-10 draft legal pages have source implementation, not runtime acceptance. AAM-11 partial metadata and preview robots; AAM-13 partial hosting fallback and preparation. CSS commit bc473c3, metadata 3e5813d, hosting preparation 5a25f6c. Current implementation cursor: complete corporate section and configurable imagery, then sitemap generation and lockfile. Missing verified business details deferred until release. No lint/typecheck/build/preview run. Accepted count remains 1/43.

## Corporate and imagery implementation — 2026-12-26
P2-06 and P3-05 source implemented: corporate section on home/services, contact anchor and configurable corporate email. P2-05/P2-08 placeholders and configurable client/logo/gallery/hero fields implemented; actual verified assets pending. Commits a6a14a3, 86dae5a, c91fb69. No runtime checks performed per owner instruction. Next implementation cursor P4-03: configurable sitemap and production metadata, then dependency lockfile. Accepted count unchanged (1/43).

## SEO implementation — 2026-12-26
P4-03 source implemented: centralized metadata for 19 routes, static route HTML metadata generation, navigation metadata, configurable HTTPS origin, canonical and OG URLs, robots and conditional sitemap generation. Preview defaults to noindex; production indexing requires explicit configuration and approval. Commits 8648b2b, ee6e5dd, bc924cb. Build plugin and generated files not verified yet. Next: dependency lockfile preparation, then formal QA. Accepted count remains 1/43.

## Lockfile preparation — 2026-12-26
Local Node 22.16.0/npm 10.9.2 available; npm ping failed EAI_AGAIN resolving registry.npmjs.org. Added feature-only GitHub Actions lockfile artifact workflow (55531d5), read-only permissions, no deployment. Push workflow query returned no runs yet. Lockfile not generated or committed. Cursor remains P0-02: retrieve genuine lockfile from runner or Codespaces, then consolidated QA. Accepted count unchanged 1/43.

## QA preparation
Feature branch quality workflow committed (5383d80): Node 22, npm ci when lockfile exists (npm install fallback for preliminary checks only), lint, typecheck, build, dist artifact. Lockfile run 51832279023 in progress; repository lockfile absent at check. No QA results or acceptance yet. Next: inspect workflow results, fix failures, confirm reproducible npm ci and private preview.

## Owner instruction — skip CI
Automatic CI triggers disabled; workflows retained for optional manual use. CI is not a development gate. Existing runs may finish; no new CI runs requested. Lockfile and local/Codespaces verification remain pending unless independently confirmed. Continue P4-04 source optimization, then remaining implementation and private preview. Acceptance unchanged.

## P4-04 source optimization
Reusable ResponsiveImage with srcSet/sizes, reserved aspect ratio, lazy gallery/client images, eager high-priority hero, async decoding and broken-image fallback. Integrated configurable image variants and narrow viewport safeguards. Commits 55d9943, c37acbd, 275d07e, 43cd6de, e4cd9c1. No new dependencies or remote font downloads. Actual image compression, bundle measurements and Lighthouse checks pending real assets and local preview. CI skipped per owner. Next P4-05/P4-06 source review; runtime acceptance remains pending.

## P4-05/P4-06 source improvements
Added Escape dismissal and focus return for mobile menu, route and anchor focus management, decorative icon hiding, improved navigation contrast and touch targets, narrow mobile layout adjustments. Commits 048d84d, 352001c, 596e3c9. Browser viewport, keyboard and WCAG checks remain pending; no acceptance claimed. CI skipped. Next P4-07 source review.

## P4-07 source review
Added HTTPS destination validation, Google Forms host/path checks, phone/email link validation and unavailable fallbacks, improved 404 recovery, case-insensitive metadata matching. Commits fa15b61, 000ea7d, 9055fa5, eb272e4. Actual external destinations and browser interactions unverified. Next P4-08/P4-09 local or Codespaces technical verification; CI skipped. Acceptance unchanged.

## Local verification handoff
Repository package-lock.json still absent (404); no Codespaces execution connector available. CI skipped per owner. Added LOCAL_VERIFICATION.md with reproducible setup, lint/typecheck/build, private port 3000 and manual checks. P4-08/P4-09 remain blocked on runtime access; owner preview and acceptance pending. No test passes claimed.

## Owner-approved enterprise light redesign
Source commits 4191ee6 (global red/white/black and Roboto), 2b14321 (sticky header, service disclosure mega menu, footer), b4d501e (hero, entry sections, breadcrumbs, CTA). Owner removed purple. Native local VS Code workflow, CI skipped. Next: local runtime and responsive/keyboard verification; no acceptance claimed. Photography and business details remain placeholders.

## Owner-approved three-slide homepage hero
Full-width near-viewport-height hero replaces single-image split layout. Three service themes, manual arrows/dots, keyboard and swipe controls, reduced-motion support, responsive background image configuration and demo fallback. No autoplay by default. Licensed local stock photography and responsive image optimization pending; no actual facility claims. Source commits 2a50c3b, 4d256b1, 8e0e57a, bf0ba5c. Runtime verification pending; CI skipped, accepted count 1/43. Next: licensed assets and local preview.

## Carousel accessibility follow-up — 2026-12-26
Source improvement: persistent live status announces slide changes; cancelled touch gestures clear swipe state. Browser verification pending. Current environment npm ping failed EAI_AGAIN and images.pexels.com DNS lookup returned no address. No CI or deployment. Acceptance remains 1/43. Local dependency installation and licensed photographs remain required.
