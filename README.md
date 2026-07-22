# QRS Website

Official website repository for the Quantitative Research Society (QRS) at Toronto Metropolitan University.

## Current stage

This repository is at the design-validation gate. The implemented surface is intentionally limited to:

- global layout;
- desktop and mobile navigation;
- the homepage;
- the footer;
- one Project Alpha card;
- one representative event card; and
- one membership call to action.

Supporting pages, forms, integrations, authentication, a database, and publication workflows are deliberately deferred until the homepage direction is reviewed and approved.

## Brand authority

All visual decisions must follow the supplied **QRS Brand Identity System v1.0 (June 2026)**. The canonical web translation is documented in [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md). Red is prohibited. Do not invent additional brand colours, results, dates, links, partners, biographies, statistics, or endorsements.

## Stack

- TypeScript and React
- Next-compatible App Router rendered with vinext/Vite
- Static structured content in `content/`
- Plain CSS design tokens and components
- Cloudflare Worker-compatible output through Sites

This keeps the first version mostly static, fast, type-safe, and maintainable without a database or CMS.

## Local development

Use Node.js 22.13 or later.

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Validation

```bash
npm run build
npm run lint
npm test
```

The build is the release gate. Also verify keyboard navigation, mobile navigation, reduced motion, contrast, external-link labels, and placeholder visibility before approval.

## Routine updates

Frequently changing information belongs in `content/`, not page components. See [docs/MAINTENANCE.md](docs/MAINTENANCE.md) for project, event, social-link, resource, and people update instructions.

## Key documentation

- [Product brief](docs/PRODUCT-BRIEF.md)
- [Brand rules](docs/BRAND-RULES.md)
- [Design system](docs/DESIGN-SYSTEM.md)
- [Homepage wireframe](docs/HOMEPAGE-WIREFRAME.md)
- [Site architecture](docs/SITE-ARCHITECTURE.md)
- [Content model](docs/CONTENT-MODEL.md)
- [Technical architecture](docs/TECHNICAL-ARCHITECTURE.md)
- [Roadmap and approval gate](docs/ROADMAP.md)
- [Decision log](docs/DECISIONS.md)
- [Content gaps](docs/CONTENT-GAPS.md)
- [Deployment guide](docs/DEPLOYMENT.md)
