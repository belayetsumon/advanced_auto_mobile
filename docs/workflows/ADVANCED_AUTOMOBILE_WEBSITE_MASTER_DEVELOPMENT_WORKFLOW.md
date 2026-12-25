# Advanced Automobile — Master Website Development Workflow

Updated: 2026-12-25
Authority: [AGENTS.md](../../AGENTS.md) and [website content](../../automobile-website-content.md). AGENTS.md takes precedence.

## Architecture
React with Vite (no Next.js), TypeScript, Bootstrap 5.3 and Lucide icons. Reusable components, centralized content/configuration, responsive layouts. No backend, database, authentication, custom booking or payments. Google Forms is the configurable appointment inquiry destination. Preserve the exact AGENTS.md palette and use licensed imagery and verified business content only.

## Execution sequence
| ID | Phase | Acceptance evidence |
|---|---|---|
| AAM-01 | Audit requirements and content | Requirements catalogue, missing content register |
| AAM-02 | Initialize frontend and Codespaces | Lockfile, scripts, devcontainer, successful startup |
| AAM-03 | Design system | Official tokens, typography, responsive layouts |
| AAM-04 | Shared components | Header, navigation, footer, CTA, accessible components |
| AAM-05 | Home | Hero, services, about, process, gallery, FAQ, CTA; verified statistics/reviews only |
| AAM-06 | Company pages | About and Why Choose Us |
| AAM-07 | Services | Catalogue and React Router service detail routes |
| AAM-08 | Gallery | Licensed images; actual completed work only when verified |
| AAM-09 | Engagement | Contact, FAQ, configurable Google Forms link |
| AAM-10 | Legal | Privacy and Terms, owner review |
| AAM-11 | SEO | Titles, descriptions, Open Graph, sitemap, robots, verified canonical URLs |
| AAM-12 | QA | Responsive, accessibility, navigation, performance, lint, type-check, build |
| AAM-13 | Deployment | Vite static build, hosting, domain, HTTPS, smoke checks |
| AAM-14 | Acceptance | Owner approval and release evidence |

## Codespaces preview (mandatory before release)
During AAM-02 add .devcontainer/devcontainer.json using a supported Node.js LTS environment compatible with the selected Vite version. Configure port 3000 forwarding, private visibility by default, and npm ci after the lockfile exists. Document setup in README. Do not store secrets in Git.

1. Open GitHub repository > Code > Codespaces > Create codespace on the development branch.
2. Run npm ci (or npm install for initial lockfile creation).
3. Run `npm run dev -- --host 0.0.0.0 --port 3000`.
4. Open Ports > 3000 > Open in Browser. Keep the port private unless the owner explicitly authorizes sharing.
5. Review all pages and interactions in the live preview; hot reload supports iterative fixes.
6. Record owner design feedback and resolve defects before release.
7. Run npm run lint, npm run typecheck, npm run build (define scripts during initialization). Verify the dist/ output and preview it using npm run preview -- --host 0.0.0.0 --port 3000 before production deployment.
8. Stop the Codespace when not needed to limit usage.

## Structure
src/ (React entry point, routes and layouts), components/ (shared UI and sections), config/ (site and booking URL), content/ (company, services, gallery, FAQ), public/ (licensed assets), docs/ (requirements, workflows, verification, deployment), .devcontainer/ (preview configuration). Use React Router for service slugs; configure hosting SPA fallback for deep links. Vite outputs dist/. For SEO, evaluate build-time pre-rendering of public routes; verify route-specific metadata in rendered HTML.

## Appointment inquiry
Visitor > services > appointment CTA > configured Google Form > submission > company review > company confirmation. Never imply submission is confirmation. If the form URL is missing, display a clear unavailable state; do not invent a URL or collect data locally.

## Git workflow
main is stable production source. Proposed development branch integrates feature/website and fix/* branches. Develop > Codespaces preview > verification > PR > review > merge > deploy. Preserve existing documents. No deployment or merge before applicable acceptance gates.

## Acceptance checklist
- [ ] All ten page types and service detail routes implemented
- [ ] AGENTS.md compliance and official palette
- [ ] Verified content, contact details and licensed imagery
- [ ] Google Forms destination verified
- [ ] Viewports 320, 375, 768, 1024, 1440px and representative intermediate widths
- [ ] Keyboard navigation, focus, accessible names, reduced motion, contrast
- [ ] No horizontal overflow, broken images, broken links or console errors
- [ ] Unique metadata, sitemap, robots and canonical URLs when domain is known
- [ ] Lint, type-check, production build and static output verification
- [ ] Codespaces preview and owner design review
- [ ] Production domain, HTTPS and smoke checks
- [ ] Owner final approval

Performance targets (not guarantees): Lighthouse performance 90+, accessibility/best practices/SEO 95+, LCP <= 2.5s, INP <= 200ms, CLS <= 0.1.

## Agent execution policy
Maintain one active phase and execution cursor. Record evidence, commands, results, blockers and next action in DEVELOPMENT_PROGRESS.md. Resolve dependencies independently where authorized. Do not fabricate facts or claim completion without evidence. Continue until acceptance or a genuine blocker. Missing Google Form, verified business content, licensed assets, domain or owner approvals must be recorded, not guessed.

## CSS framework policy
Use Bootstrap 5.3 as the sole CSS framework, with custom CSS variables and scoped styles for the official red, black and purple design system. Use Bootstrap grid, responsive utilities and components where appropriate. React owns interactive component state; avoid conflicting DOM manipulation. Do not install Tailwind CSS or another CSS framework. Verify accessibility, responsive behavior and brand styling.
