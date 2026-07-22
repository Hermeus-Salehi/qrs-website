# Site Architecture

## Validation-stage navigation

The current build is one route. Header links move to sections on the homepage:

- About
- Projects
- Learn
- Events
- Join QRS

This prevents empty supporting pages and keeps the design approval gate intact.

## Approved future sitemap

```text
/
├── about
├── projects
│   └── [project-slug]
├── research
│   └── [publication-slug]
├── learn
│   └── [resource-slug]
├── events
│   └── [event-slug]
├── team
├── partners
├── join
├── resources
└── contact
```

Institutional additions after core routes:

- sponsorship
- competitions
- publications/archive
- alumni/contributor history

## Information architecture principles

- Organize around visitor tasks rather than forcing every page under Education, Internals, or Externals.
- Use those pillars as conceptual navigation and content tags.
- Keep Projects, Learn, Events, and Join as direct top-level destinations.
- Surface GitHub, calendar, membership, and collaboration links centrally and conditionally.
- Every project route follows a shared structured template.
- Publication status must be explicit; do not imply peer review.

## Expensive-to-reverse decisions

- Final production domain and hosting access policy
- Official logo asset package and favicon export
- Public member application platform
- Calendar provider and privacy settings
- Content authoring model beyond typed files
- Analytics/privacy tooling
- Project/publication URL schema after links are widely shared

Do not commit these choices without confirmed requirements.

