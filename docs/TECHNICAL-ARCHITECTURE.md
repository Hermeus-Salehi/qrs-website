# Technical Architecture

## Recommendation

Use a mostly static, component-based TypeScript site with React and App Router conventions, built through vinext/Vite for Cloudflare Worker-compatible output.

Why:

- QRS content is primarily editorial and changes at a manageable cadence.
- Static rendering is fast, accessible, inexpensive, and easy to maintain.
- Typed content files meet current needs without a database or CMS.
- Reusable templates can support projects, events, people, resources, and publications later.
- Sites provides a low-maintenance hosting path while preserving standard source control.

## Layers

```text
Typed content files
        ↓
Reusable React components
        ↓
App Router pages and metadata
        ↓
vinext/Vite production build
        ↓
Cloudflare Worker-compatible Sites output
```

## Current component plan

- `SiteHeader`: desktop/mobile anchor navigation
- `BrandMark`: approved logo asset wrapper and sizing
- `MathField`: decorative static canvas motif
- `SectionHeader`: numbered editorial heading pattern
- `ProjectCard`: typed project evidence
- `EventCard`: typed event status and details
- `MembershipCTA`: membership pathways and placeholder handling
- `SiteFooter`: centralized links and institutional location

## Data strategy

- `content/projects.ts`
- `content/events.ts`
- `content/site.ts`
- future: `people.ts`, `resources.ts`, `partners.ts`, `publications.ts`

No database, authentication, CMS, analytics, form service, or calendar API is needed in the validation stage.

## Rendering and JavaScript

- Server-render the entire page.
- Use client JavaScript only for the mobile menu and static canvas drawing.
- The page remains meaningful if JavaScript fails.
- Do not animate the mathematical field.

## Security and privacy

- No secrets in source.
- No user input or data collection in this stage.
- Add `noopener`/`noreferrer` behaviour for external links as appropriate.
- Validate future external URLs before publication.
- Do not publish unapproved personal data.

## SEO foundation

- Site-specific title and description
- Canonical-ready metadata
- Open Graph metadata without fabricated imagery
- robots and sitemap support when real routes exist
- Organization schema only after official contact URLs are confirmed

