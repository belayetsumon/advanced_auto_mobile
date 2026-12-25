# AAM-01 — Requirements and content audit
Date: 2026-12-26. Scope: repository documentation review; no runtime verification.

## Requirements catalogue
Authority: [AGENTS](../../AGENTS.md), [website copy](../../automobile-website-content.md), [master workflow](ADVANCED_AUTOMOBILE_WEBSITE_MASTER_DEVELOPMENT_WORKFLOW.md), [priority workflow](PRIORITY_BASED_DEVELOPMENT_WORKFLOW.md).

| Area | Requirement | Phase |
|---|---|---|
| Foundation | React/Vite/TypeScript, Bootstrap 5.3 only, Lucide, React Router, private Codespaces port 3000, lockfile and lint/typecheck/build scripts | 02 |
| Brand | Official AGENTS tokens, Inter or Manrope, responsive and accessible shared components | 03–04 |
| Home | Hero, about, services, advantages, process, gallery, FAQ, appointment CTA, footer; statistics/reviews only if verified | 05 |
| Company | About, mission, vision, values, Why Choose Us | 06 |
| Services | Overview and individual service detail routes; ten proposed categories and 25 brochure-derived items | 07 |
| Gallery | Licensed imagery; verified workshop/completed work only | 08 |
| Engagement | Contact, FAQ, corporate inquiries via approved channels, configurable Google Form with unavailable state | 09 |
| Legal | Privacy and terms adapted to actual practices and owner review | 10 |
| SEO | Unique titles/descriptions, Open Graph, sitemap, robots, canonical URLs once domain known; evaluate prerendering | 11 |
| QA | 320/375/768/1024/1440px, keyboard, focus, contrast, reduced motion, links, images, console, lint/typecheck/build and preview | 12 |
| Release | Static dist hosting, SPA fallback, HTTPS, smoke checks, owner approval | 13–14 |

No backend, authentication, payment, custom scheduling or local appointment data storage.

## Content reconciliation
Reviewed the complete website copy, brand identity, asset inventory, company profile, service catalogue, brochure extraction, contact information, corporate clients and brochure reference README. The copy contains nine generic service summaries; the brochure catalogue has 25 items across ten proposed categories. Preserve all 25 in the future catalogue, map generic summaries to relevant categories, and obtain confirmation of additional subservices before publication. Company name and tagline are brochure-derived. Historical claims (including since 2014) are not verified current facts. The proposed dark-purple refinement is not approved; retain AGENTS tokens. Corporate inquiry uses approved contact channels only. Appointment submission is not confirmation.

## Missing-content register
| Item | Evidence / status | Required resolution |
|---|---|---|
| Company identity and history | Brochure-derived name/tagline and 2014 claim | Owner confirm current wording/history |
| Services and vehicle coverage | 25 historical items; generic copy adds subservices | Confirm current availability, supported makes/models and category mapping |
| Contact | Brochure-derived address and email | Confirm current address/email, phone, WhatsApp, hours, map pin |
| Appointment | No configured Google Forms URL | Owner supply and verify form; unavailable state until then |
| Brand | Proposed dark purple refinement | Owner approval before changing official tokens |
| Images and logos | Inventory only; original brochure binaries absent | Obtain high-resolution assets and usage permissions; no stock as actual work |
| Corporate clients | Approximately 23 brochure logos, some tentative | Confirm identities, current relationships and permission |
| Claims | 24-hour service/security, CCTV, certification, card payment, VROOME, no hidden charges and other brochure claims unverified | Confirm individually or omit |
| Statistics and testimonials | Placeholders only | Verified figures and consented authentic reviews or omit |
| Social links | Placeholders | Supply verified URLs or omit |
| Legal | Starter templates | Confirm data practices, third parties, cookies/analytics, privacy contact and legal review |
| Deployment | Domain and hosting not specified | Confirm before canonical URLs and release |

## Gate evidence
Documentation audit and missing-content register produced. Missing content does not prevent technical scaffolding with explicit unavailable states, but prevents publication of affected claims and final acceptance. No build, lint, browser, Codespaces or owner acceptance performed. Next: AAM-02 after recording the audit gate.
