# Content Model

Frequently changing content lives in typed files under `content/`. Components receive data and must not contain organization facts that change over time.

## Shared state values

Use explicit human-readable states such as:

- `active`
- `data-analysis-underway`
- `planned`
- `in-development`
- `completed`
- `archived`
- `to-be-announced`

The displayed label is stored or derived centrally. Do not encode status only by colour.

## Project

```ts
type Project = {
  title: string;
  slug: string;
  status: string;
  summary: string;
  description: string;
  researchQuestion: string;
  objective: string;
  category: string[];
  lead: string | null;
  contributors: string[];
  methods: string[];
  data: string | null;
  timeline: string | null;
  milestones: string[];
  repository: string | null;
  report: string | null;
  presentation: string | null;
  notebook: string | null;
  results: string;
  limitations: string[];
  nextSteps: string[];
  skills: string[];
  featured: boolean;
  dateCreated: string | null;
  dateUpdated: string | null;
};
```

## Event

```ts
type Event = {
  title: string;
  slug: string;
  description: string;
  eventType: string;
  startDate: string | null;
  endDate: string | null;
  startTime: string | null;
  endTime: string | null;
  location: string | null;
  onlineLink: string | null;
  registrationLink: string | null;
  calendarLink: string | null;
  organizer: string | null;
  capacity: number | null;
  status: string;
  featured: boolean;
};
```

## Person

```ts
type Person = {
  name: string;
  role: string;
  biography: string | null;
  researchInterests: string[];
  projectInvolvement: string[];
  linkedin: string | null;
  github: string | null;
  photograph: string | null;
  publicationApproved: boolean;
  displayOrder: number;
};
```

## Resource

```ts
type Resource = {
  title: string;
  description: string;
  category: string;
  resourceType: string;
  link: string | null;
  file: string | null;
  status: string;
  author: string | null;
  date: string | null;
  tags: string[];
};
```

## Partner

```ts
type Partner = {
  name: string;
  partnerType: string;
  description: string;
  logo: string | null;
  website: string | null;
  relationshipStatus: string;
  approved: boolean;
};
```

## Social links

One central object stores GitHub, Instagram, LinkedIn, Discord, public calendar, membership form, email, newsletter, and future platforms. Any `null` link is automatically hidden. Components must never recreate these URLs locally.

## Placeholder rule

Unknown fields remain `null`, empty, or carry an explicit truthful state. Never generate plausible-looking filler dates, team members, institutions, metrics, or URLs.

