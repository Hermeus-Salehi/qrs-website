# AGENTS.md

## Repository purpose

This repository contains the official public website for the Quantitative Research Society (QRS) at Toronto Metropolitan University. Treat it as a durable institutional research website, not a temporary student-club landing page, finance club, trading terminal, or generic startup site.

## Current approval gate

The repository is in design validation. Do not create supporting pages or propagate the homepage design beyond the approved validation surface until the user explicitly approves the homepage direction. The allowed surface is the homepage, global layout, desktop/mobile navigation, footer, one project card, one event card, and one membership CTA.

## Brand authority

- The supplied `QRS Brand Identity System v1.0, June 2026` is the final visual authority.
- Use only the official palette in `docs/DESIGN-SYSTEM.md`.
- Never use red in QRS brand work, including error UI.
- Use Playfair Display for display/headline roles and Inter for body, captions, labels, and UI.
- Use gold as a controlled accent only.
- Preserve official logo proportions, clear space, colour, and typography. Never redraw or distort the crest.
- Prefer disciplined grids, generous white space, high contrast, concise language, and restrained mathematical/data graphics.
- Avoid unsupported hues, rainbow charts, excessive gradients, glow, glassmorphism, chartjunk, meme-like visuals, generic club-flyer styling, and low-contrast logo placement.

## Content integrity

- Never fabricate research results, accuracy, profitability, member counts, dates, links, publications, sponsors, partners, testimonials, awards, faculty endorsements, biographies, or institutional recognition.
- Do not treat illustrative examples in the Brand Book as real QRS facts.
- Use explicit states such as `Results pending`, `Date to be announced`, `Repository coming soon`, or `In development`.
- Store missing links as `null` and hide their controls automatically.
- Do not publish personal information or photographs without approval.

## Technical conventions

- Use TypeScript with strict mode.
- Keep pages presentational and read changing information from typed files in `content/`.
- Reuse components from `components/`; do not duplicate project, event, link, or CTA markup.
- Use CSS custom properties for every colour, type, spacing, radius, border, and motion value.
- Keep dependencies minimal. Do not add a database, CMS, authentication, analytics, or third-party integration without a demonstrated need and approval.
- Preserve vinext, Vite, Cloudflare Worker ESM output, and `.openai/hosting.json`.
- Keep secrets out of the repository. Document any future variables in `.env.example` and store production values through the host.
- Avoid unrelated changes and preserve user-authored work.

## Directory conventions

- `app/`: routes, metadata, and global CSS
- `components/`: reusable interface components
- `content/`: frequently changing typed data and central links
- `public/`: approved public assets and self-hosted fonts
- `docs/`: product, brand, architecture, maintenance, and decision records
- `tests/`: rendered-output and content-integrity checks

## Commands

```bash
npm run dev
npm run build
npm run lint
npm test
```

Use Node.js 22.13 or later. A successful build is required before handoff.

## Testing requirements

- Verify the page server-renders and contains no starter-preview marker.
- Verify there is no literal red colour token or unlabelled fabricated data.
- Verify all central links with a `null` value are hidden.
- Test the desktop and mobile navigation with a keyboard.
- Test at representative mobile, tablet, and desktop widths.
- Confirm focus remains visible and all interactive targets are at least 44 by 44 CSS pixels on touch layouts.
- Confirm the page remains understandable with JavaScript or animation unavailable.

## Accessibility requirements

- Use semantic landmarks and one clear `h1`.
- Provide a skip link, visible focus states, descriptive link text, and correct button semantics.
- Meet WCAG AA contrast; never rely on colour alone.
- Decorative graphics must be hidden from assistive technology.
- Respect `prefers-reduced-motion` and do not require motion to understand content.
- Use approved alt text for meaningful images; do not repeat adjacent text in alt text.

## Performance requirements

- Prefer static rendering and self-hosted, subsetted fonts.
- Avoid decorative stock imagery, unnecessary client state, heavy animation, and large dependencies.
- Keep above-the-fold graphics code-native or optimized.
- Run a production build and inspect the rendered page before release.

## Maintainability rule

A future executive should be able to update events, meeting details, projects, statuses, repositories, reports, people, resources, social links, and contact information by editing `content/` only. If an update requires changing a core component, improve the content model before adding the item.

