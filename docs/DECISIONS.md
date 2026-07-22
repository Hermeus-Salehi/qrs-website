# Decision Log

## 2026-07-21 - Use a static-first React/vinext architecture

Decision: Use TypeScript, React, App Router conventions, and vinext/Vite with typed content files.

Reason: The current product is editorial, requires strong performance and simple maintenance, and has no justified need for a database, authentication, or CMS.

## 2026-07-21 - Enforce the homepage design approval gate

Decision: Build only the global shell and homepage validation surface.

Reason: The user explicitly requires review before the design propagates to supporting pages.

## 2026-07-21 - Translate print typography for accessible web use

Decision: Preserve Playfair Display/Inter roles and the Brand Book hierarchy while raising body sizes to accessible web defaults and using fluid display sizes.

Reason: The Brand Book scale is presented in print-style dimensions; direct use of 11px body text would not be suitable for a public website.

## 2026-07-21 - Use a 4px spacing base and 12/8/4 grid

Decision: Implement a 4px spacing scale, 12-column desktop grid, 8-column tablet grid, and 4-column mobile grid.

Reason: These are conservative web translations of the Brand Book's explicit requirements for strong margins, consistent spacing, grid alignment, and generous white space. The book does not supply numeric web breakpoints.

## 2026-07-21 - Keep missing links null and controls hidden

Decision: Centralize external links and render only verified non-null values.

Reason: Prevent broken or invented GitHub, calendar, membership, social, and contact links.

## 2026-07-21 - No database, CMS, auth, or form integration in validation

Decision: Defer all four.

Reason: They add cost and maintenance without helping the visual approval goal.

## 2026-07-21 - Treat Brand Book examples as illustrative only

Decision: Do not reuse sample people, event dates, KPIs, web addresses, faculty quotes, or charts as QRS facts.

Reason: They are design examples and conflict with the explicit non-fabrication rule.

## Pending decisions

- Official production logo exports and favicon
- Approved organization email and application link
- Calendar and social links
- Domain and deployment access level
- Contact/form provider
- Analytics and privacy policy
- CMS trigger threshold

