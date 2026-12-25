# AGENTS.md

## Project Overview

Build a premium, mostly static website for an automobile service company.

- **Architecture:** Frontend-only static website
- **Primary purpose:** Present the company, showcase services and completed work, and generate appointment inquiries
- **Booking:** Use Google Forms through a link or responsive embed
- **Backend:** Not required
- **Design direction:** Premium, modern, bold, professional, automotive-focused
- **Primary palette:** White, red and black
- **Responsive targets:** Mobile, tablet, laptop, and desktop

## Core Principles

1. Prioritize visual quality, usability, accessibility, and performance.
2. Keep the implementation simple and static unless the project requirements explicitly change.
3. Do not add a backend, database, authentication, admin dashboard, custom booking API, or payment system.
4. Do not create a custom appointment-management workflow. Appointment requests must go to the configured Google Form.
5. Use reusable components and consistent design tokens.
6. Do not invent company details, certifications, customer reviews, statistics, addresses, or service guarantees. Use clearly marked placeholders until verified content is supplied.
7. Do not add dependencies unless they provide clear value.

## Design System

### Color Palette

Use these colors as the starting design tokens:

| Token | Hex | Intended use |
|---|---|---|
| `--color-black` | `#090909` | Headings and footer |
| `--color-charcoal` | `#171717` | Dark footer surfaces |
| `--color-red` | `#E50925` | Primary actions and important highlights |
| `--color-deep-red` | `#C90020` | CTA backgrounds |
| `--color-soft-red` | `#FFF1F2` | Subtle highlights |
| `--color-white` | `#FFFFFF` | Main background |
| `--color-gray` | `#52525B` | Secondary text |
| `--color-light` | `#F5F5F7` | Light section backgrounds |

### Color Usage

- Use white as the dominant background and black for text and footer.
- Use red for primary CTA buttons, active states, and key emphasis.
- Use red for icons and soft red for decorative highlights. No purple.
- Maintain readable contrast. Never use color alone to communicate meaning.
- Avoid excessive neon, glow, gradients, or effects that make the site resemble a gaming interface.

### Typography and Layout

- Use Google Roboto variable font exclusively, normal and italic, weights 100–900.
- Establish a clear heading hierarchy and comfortable body-text line length.
- Use consistent spacing, alignment, border radii, and container widths.
- Use high-quality automotive and workshop imagery with appropriate licensing.
- Keep layouts uncluttered and give important content room to breathe.

## Pages and Content Structure

Implement the pages required by the project:

1. Home
2. About Us
3. Services
4. Service Details
5. Gallery
6. Why Choose Us
7. Contact Us
8. FAQ
9. Privacy Policy
10. Terms & Conditions

The homepage should generally include:

1. Header and navigation
2. Hero section with primary and secondary CTAs
3. Company statistics (verified figures only)
4. About section
5. Services overview
6. Why Choose Us
7. Work/gallery showcase
8. Service process
9. Testimonials (authentic reviews only)
10. FAQ
11. Final appointment CTA
12. Footer

If the supplied project scope or design differs, follow the latest explicit project requirements.

## Google Forms Booking

- Use a configurable Google Forms URL; do not hardcode an invented URL.
- The primary booking CTA should open the configured form.
- If the form is embedded, use a responsive iframe wrapper with an accessible title.
- Provide a normal link fallback if embedding is blocked or unavailable.
- Do not collect or store appointment data in the website itself.
- Do not imply that a booking is confirmed unless Google Forms or the company process actually confirms it.

## Technical Guidelines

Follow the framework and conventions already present in the repository. Do not replace the existing stack without a clear reason.

If starting from an empty project, a suitable stack is:

- React with Vite (no Next.js)
- TypeScript
- Bootstrap 5.3
- Lucide icons
- Framer Motion only where motion materially improves the experience

Implementation requirements:

- Use semantic HTML.
- Build reusable components for repeated UI patterns.
- Keep content and configuration separate from presentation where practical.
- Use responsive CSS Grid and Flexbox.
- Use optimized images (prefer AVIF or WebP where supported).
- Lazy-load below-the-fold images.
- Avoid unnecessary client-side JavaScript.
- Keep components focused and maintainable.
- Do not add a CMS or runtime data service unless explicitly requested.

## Responsive Requirements

Design mobile-first and verify at these viewport ranges:

| Device | Width |
|---|---:|
| Small mobile | 320–374px |
| Mobile | 375–767px |
| Tablet | 768–1023px |
| Laptop | 1024–1439px |
| Desktop | 1440px and above |

Requirements:

- No horizontal overflow.
- Navigation must work on touch devices and with a keyboard.
- Buttons and links must have comfortable touch targets.
- Forms and embedded Google Forms must fit narrow screens.
- Images must preserve their intended aspect ratio without distortion.
- Typography and spacing must scale appropriately.

## Motion and Interaction

Use restrained, purposeful motion:

- Smooth but accessible navigation transitions
- Subtle scroll-reveal effects
- Lightweight card and button hover states
- Image transitions
- Optional counters for verified statistics

Respect `prefers-reduced-motion`. Do not make essential content dependent on animation.

## Accessibility

Aim for WCAG 2.2 AA:

- Use semantic landmarks and logical heading order.
- Provide visible keyboard focus styles.
- Ensure all interactive controls are keyboard accessible.
- Associate form labels with their controls.
- Provide useful alternative text for meaningful images.
- Maintain sufficient text and UI contrast.
- Give icon-only controls accessible names.
- Ensure mobile menus and accordions expose their expanded state.
- Support reduced-motion preferences.

## SEO and Performance

- Add unique page titles and meta descriptions.
- Use canonical URLs where appropriate.
- Include Open Graph metadata.
- Provide `sitemap.xml` and `robots.txt`.
- Use descriptive image alt text.
- Add relevant LocalBusiness structured data only when verified business details are available.
- Optimize fonts and images.
- Avoid layout shifts by reserving image dimensions.
- Use Vite static production output and CDN-friendly assets. Configure SPA route fallback on hosting, or pre-render public routes where needed for SEO.
- Treat Lighthouse scores as targets, not guarantees.

Suggested targets:

- Lighthouse Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+
- Core Web Vitals: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1

## Content Integrity

- Use only company information provided by the project owner.
- Mark missing content as a clear placeholder, such as `[Company Name]` or `[Phone Number]`.
- Do not publish sample statistics, fake testimonials, unverified brand partnerships, fabricated certifications, or unsupported warranty claims.
- Ensure contact details and business hours are consistent across the site.

## Quality Checks

Before considering work complete:

1. Run the repository's available lint and type-check commands.
2. Run the production build.
3. Test all navigation links and CTAs.
4. Verify the Google Forms link or embed.
5. Check every page at mobile, tablet, and desktop widths.
6. Check keyboard navigation and visible focus states.
7. Check for horizontal overflow and broken images.
8. Verify page metadata and basic SEO files.
9. Confirm there are no console errors or broken routes.

## Scope Guardrails

Unless explicitly requested, do not implement:

- Backend services or APIs
- Database or ORM
- Admin dashboard
- User accounts or authentication
- Custom appointment booking or scheduling
- Payment processing
- Customer portals
- Server-side customer data storage

The expected result is a polished, responsive, static corporate website with Google Forms as the appointment inquiry destination.

## CSS framework policy
Use Bootstrap 5.3 as the sole CSS framework, with custom CSS variables and scoped styles for the approved white, red and black design system. Use Bootstrap grid, responsive utilities and components where appropriate. React owns interactive component state; avoid conflicting DOM manipulation. Do not install Tailwind CSS or another CSS framework. Verify accessibility, responsive behavior and brand styling.

## Owner-approved enterprise redesign
Sticky white header, black utility bar, responsive disclosure mega menu with ten service categories, red CTA, three-slide full-width hero, expertise strip, service catalogue before about, corporate section, black four-column footer. Desktop navigation expands at 1200px; below that use a collapsible touch-friendly menu. Target 1320px maximum Bootstrap container, 44px touch targets, 48px buttons, 40–48px mobile and up to 96px desktop section spacing. CI skipped; native local VS Code verification preferred. No acceptance until actual checks.

## Owner-approved three-slide homepage hero
Full-width near-viewport-height hero replaces single-image split layout. Three service themes, manual arrows/dots, keyboard and swipe controls, reduced-motion support, responsive background image configuration and demo fallback. No autoplay by default. Licensed local stock photography and responsive image optimization pending; no actual facility claims. Source commits 2a50c3b, 4d256b1, 8e0e57a, bf0ba5c. Runtime verification pending; CI skipped, accepted count 1/43. Next: licensed assets and local preview.
