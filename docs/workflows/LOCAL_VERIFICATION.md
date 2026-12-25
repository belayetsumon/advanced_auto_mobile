# Local verification (CI skipped)

Use feature/website in a private Codespace or local Node 22 environment.

```sh
git switch feature/website
npm install --package-lock-only --ignore-scripts --no-audit --no-fund
npm ci
npm run lint
npm run typecheck
npm run build
npm run dev -- --host 0.0.0.0 --port 3000
```

Commit the genuine generated package-lock.json after checking it matches package.json. Keep port 3000 private. Do not enable indexing or deploy demo content.

## Manual checks
- Visit home, about, services, all ten service details, gallery, why-choose-us, FAQ, contact, privacy, terms and an invalid route.
- Test at 320, 375, 768, 1024 and 1440 pixels; inspect overflow, images and console.
- Test keyboard focus, skip link, Escape menu dismissal, FAQ and contact anchors.
- Confirm demo appointment fallback; test actual Google Forms only after approved URL supplied.
- Inspect dist route HTML, robots and metadata; verify indexing remains disabled.
- Record commands, exit codes, browser evidence and defects before acceptance.

No checks are claimed passed by this checklist.
