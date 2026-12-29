# Advanced Automobile — Development Progress

Updated: 2026-12-26

Master plan: [Development workflow](ADVANCED_AUTOMOBILE_WEBSITE_MASTER_DEVELOPMENT_WORKFLOW.md)

Active execution cursor: P4-08/P4-09 — local or Codespaces technical verification.

| Phase | Status |
|---|---|
| AAM-01 | ACCEPTED (documentation gate) |
| AAM-02 | SOURCE IMPLEMENTED / VERIFICATION PENDING |
| AAM-03 | SOURCE IMPLEMENTED / VERIFICATION PENDING |
| AAM-04 | SOURCE IMPLEMENTED / VERIFICATION PENDING |
| AAM-05 | SOURCE IMPLEMENTED / VERIFICATION PENDING |
| AAM-06 | SOURCE IMPLEMENTED / VERIFICATION PENDING |
| AAM-07 | SOURCE IMPLEMENTED / VERIFICATION PENDING |
| AAM-08 | SOURCE IMPLEMENTED / VERIFICATION PENDING |
| AAM-09 | SOURCE IMPLEMENTED / VERIFICATION PENDING |
| AAM-10 | SOURCE IMPLEMENTED / VERIFICATION PENDING |
| AAM-11 | PARTIAL IMPLEMENTATION |
| AAM-12 | PENDING |
| AAM-13 | PARTIAL IMPLEMENTATION |
| AAM-14 | PENDING |

## Evidence
- Repository access verified; AGENTS.md reviewed; initial repository structure inspected.
- Master workflow committed, including mandatory Codespaces preview.
- Complete website copy and all supporting content documents reviewed; [AAM-01 audit and missing-content register](AAM-01_REQUIREMENTS_AND_CONTENT_AUDIT.md) committed.
- No application implementation, build, live preview or acceptance verification yet.

## Next action
Initialize frontend and Codespaces configuration under AAM-02. Runtime validation and owner content confirmation remain pending.

## Tracking policy
Record each phase's evidence, commands, results, blockers and next action. Mark accepted only after verification. Do not infer acceptance from source changes.

## Architecture decision — 2026-12-25
Owner selected pure React with Vite instead of Next.js. Retain TypeScript, Bootstrap 5.3 and Lucide; use React Router and static dist/ deployment. AAM-02 must configure Codespaces port 3000 and hosting deep-link fallback. No implementation or verification yet.

## CSS framework policy
Use Bootstrap 5.3 as the sole CSS framework, with custom CSS variables and scoped styles for the approved white, red and black design system. Use Bootstrap grid, responsive utilities and components where appropriate. React owns interactive component state; avoid conflicting DOM manipulation. Do not install Tailwind CSS or another CSS framework. Verify accessibility, responsive behavior and brand styling.

## AAM-02 implementation evidence — 2026-12-26
Scaffold committed: package.json, TypeScript/Vite/ESLint config, React entry, official CSS tokens, Bootstrap/Lucide/Router declarations, devcontainer port 3000. README updated. Node 22 Codespaces selected. No dependency installation or lockfile generation verified; no lint, typecheck, build or live preview yet. P0-02 remains active until runtime evidence. Next: generate lockfile and validate in Codespaces or CI. Demo content authorized; production approval still required.

## Implementation-first update — 2026-12-26
Owner authorizes deferring formal verification until implementation is complete. Acceptance checkboxes remain unchanged. AAM-02 scaffold, AAM-03 styling, AAM-04 shared components, AAM-05 home, AAM-06 company, AAM-07 service catalogue/detail routes, AAM-08 gallery placeholders, AAM-09 contact/FAQ/configurable booking and AAM-10 draft legal pages have source implementation, not runtime acceptance. AAM-11 partial metadata and preview robots; AAM-13 partial hosting fallback and preparation. CSS commit bc473c3, metadata 3e5813d, hosting preparation 5a25f6c. Current implementation cursor: complete corporate section and configurable imagery, then sitemap generation and lockfile. Missing verified business details deferred until release. No lint/typecheck/build/preview run. Accepted count remains 1/43.

## Corporate and imagery implementation — 2026-12-26
P2-06 and P3-05 source implemented: corporate section on home/services, contact anchor and configurable corporate email. P2-05/P2-08 placeholders and configurable client/logo/gallery/hero fields implemented; actual verified assets pending. Commits a6a14a3, 86dae5a, c91fb69. No runtime checks performed per owner instruction. Next implementation cursor P4-03: configurable sitemap and production metadata, then dependency lockfile. Accepted count unchanged (1/43).

## SEO implementation — 2026-12-26
P4-03 source implemented: centralized metadata for 19 routes, static route HTML metadata generation, navigation metadata, configurable HTTPS origin, canonical and OG URLs, robots and conditional sitemap generation. Preview defaults to noindex; production indexing requires explicit configuration and approval. Commits 8648b2b, ee6e5dd, bc924cb. Build plugin and generated files not verified yet. Next: dependency lockfile preparation, then formal QA. Accepted count remains 1/43.

## Lockfile preparation — 2026-12-26
Local Node 22.16.0/npm 10.9.2 available; npm ping failed EAI_AGAIN resolving registry.npmjs.org. Added feature-only GitHub Actions lockfile artifact workflow (55531d5), read-only permissions, no deployment. Push workflow query returned no runs yet. Lockfile not generated or committed. Cursor remains P0-02: retrieve genuine lockfile from runner or Codespaces, then consolidated QA. Accepted count unchanged 1/43.

## Lockfile runner result
Run 51832071194 succeeded; artifact 17866272015 downloaded and contains package-lock.json (116580 bytes). Workflow updated (2ca8aa43) to commit generated lockfile on feature/website only, with contents write permission. Repository lockfile commit not yet confirmed. Next: verify lockfile commit and begin QA. Accepted count unchanged.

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

## Documentation alignment — 2026-12-26
Corrected obsolete palette references in priority workflow (a4c63c13) and progress record to match AGENTS.md. No application source or runtime acceptance changes; accepted count remains 1/43. Lockfile integration, licensed assets and local QA remain outstanding. No CI or deployment initiated.

## Recovery check — 2026-12-30
AGENTS.md, master workflow and progress reviewed. package-lock.json still absent on feature/website (404). Existing successful artifact 17866272015 downloaded again; ZIP contains package-lock.json (116580 bytes). npm ping --fetch-retries=0 --fetch-timeout=5000 failed EAI_AGAIN resolving registry.npmjs.org. Artifact is available locally but not yet committed; connector cannot directly transfer ZIP member to repository. No new CI, acceptance, merge or deployment. Next: integrate genuine lockfile, continue source preparation and verify locally when dependencies are available. Acceptance unchanged (1/43).
