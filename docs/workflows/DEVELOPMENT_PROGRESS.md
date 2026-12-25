# Advanced Automobile — Development Progress

Updated: 2026-12-25

Master plan: [Development workflow](ADVANCED_AUTOMOBILE_WEBSITE_MASTER_DEVELOPMENT_WORKFLOW.md)

Active execution cursor: AAM-01 — Requirements and content audit.

| Phase | Status |
|---|---|
| AAM-01 | IN_PROGRESS |
| AAM-02 | PENDING |
| AAM-03 | PENDING |
| AAM-04 | PENDING |
| AAM-05 | PENDING |
| AAM-06 | PENDING |
| AAM-07 | PENDING |
| AAM-08 | PENDING |
| AAM-09 | PENDING |
| AAM-10 | PENDING |
| AAM-11 | PENDING |
| AAM-12 | PENDING |
| AAM-13 | PENDING |
| AAM-14 | PENDING |

## Evidence
- Repository access verified; AGENTS.md reviewed; initial repository structure inspected.
- Master workflow committed, including mandatory Codespaces preview.
- Website content document requires full review.
- No application implementation, build, live preview or acceptance verification yet.

## Next action
Complete AAM-01 content audit and missing-content register, then initialize frontend and Codespaces configuration under AAM-02.

## Tracking policy
Record each phase's evidence, commands, results, blockers and next action. Mark accepted only after verification. Do not infer acceptance from source changes.

## Architecture decision — 2026-12-25
Owner selected pure React with Vite instead of Next.js. Retain TypeScript, Bootstrap 5.3 and Lucide; use React Router and static dist/ deployment. AAM-02 must configure Codespaces port 3000 and hosting deep-link fallback. No implementation or verification yet.

## CSS framework policy
Use Bootstrap 5.3 as the sole CSS framework, with custom CSS variables and scoped styles for the official red, black and purple design system. Use Bootstrap grid, responsive utilities and components where appropriate. React owns interactive component state; avoid conflicting DOM manipulation. Do not install Tailwind CSS or another CSS framework. Verify accessibility, responsive behavior and brand styling.
