# QRS Homepage Wireframe

Status: design-validation wireframe  
Purpose: validate brand fidelity, hierarchy, navigation, calls to action, and mobile behaviour before any supporting page is designed

## Visitor promise

Within ten seconds, a visitor should understand that QRS is a student-led quantitative research organization at Toronto Metropolitan University, that it combines education with collaborative research, and that people can join, contribute, explore the work, or collaborate.

## Global shell

1. Skip link.
2. White desktop navigation / compact mobile navigation.
3. Main content on the 12/8/4-column grid.
4. QRS Blue institutional footer.

## Desktop content sequence

### 1. Hero - 7/5 split

Left:

- Eyebrow: `Toronto Metropolitan University`
- H1: `Quantitative thinking. Real-world impact.`
- Purpose: `QRS is a student-led quantitative research organization where students learn rigorous methods, build collaborative projects, and publish credible proof of work.`
- Primary CTA: `Join QRS`
- Secondary CTA: `Explore Project Alpha`
- Small line: `Research. Model. Discover. Impact.`

Right:

- Static mathematical field using a restrained network/regression/distribution motif.
- QRS Blue structure, cool-gray grid, one QRS Gold signal.
- Decorative only; hidden from assistive technology.

### 2. Organization introduction

Editorial statement spanning 8 columns with a 4-column index rail:

- `A research organization, not a trading club.`
- Short description of cross-disciplinary participation.
- Index: Education / Internals / Externals.

### 3. Three operating pillars

One continuous band, not three floating cards:

- Education: methods, technical training, onboarding.
- Internals: projects, teams, papers, models, repositories.
- Externals: events, partnerships, outreach, collaboration.

Each pillar receives a number, a concise title, one paragraph, and a fine divider.

### 4. Featured work

Section header: `Current research`  
One representative `ProjectCard` only:

- Project Alpha
- Status: `Data analysis underway`
- Research question: whether historical quantitative information can help forecast market gain or loss about five trading days ahead using a simple multivariate regression framework.
- Methods: multivariate regression, signal extraction, backtesting/validation planning.
- Output states: `Results pending`, `Repository coming soon`, `Report in development`.
- CTA: `View project overview` anchors to the expanded summary in this validation page; no supporting route is created yet.

### 5. Current priorities

An editorial checklist, not numerical KPIs:

- Establish reproducible project workflows.
- Build technical onboarding resources.
- Prepare Project Alpha analysis and documentation.
- Develop collaboration pathways.

### 6. Upcoming event

One representative `EventCard` only. Because no real event date, venue, or registration link is supplied, the card is explicitly labelled:

- Title: `QRS research orientation`
- Type: `Member onboarding`
- Status: `Programming in development`
- Date: `To be announced`
- Location: `To be confirmed`
- Registration action: hidden until a verified URL exists.

### 7. Research areas

Text-led list across two rows: mathematics, statistics, computer science, machine learning, economics, econometrics, quantitative finance, data science, operations research, and applied research.

No decorative icons are required.

### 8. Education and onboarding

Navy band with a short path:

1. Learn the research workflow.
2. Build technical foundations.
3. Join a collaborative project.
4. Document and present the work.

CTA: `See how membership works` moves to the membership CTA on the same page during validation.

### 9. Membership CTA

One representative `MembershipCTA`:

- Headline: `Build the skills. Contribute the work.`
- General membership and project contribution described without promises of outcomes.
- Primary CTA: `Express interest` is visibly marked `Application link coming soon` and is not a dead link.
- Secondary CTA: `Contribute to a project` moves to Project Alpha.

### 10. Collaboration

Short audience-specific pathways for faculty, student organizations, universities, and industry. No partner names or logos are shown without confirmation.

CTA: `Collaborate with QRS` is an in-page informational anchor until contact details are approved.

### 11. Public access strip

- GitHub repository link uses the verified repository URL.
- Public calendar is shown as `Coming soon` and has no control while its URL is null.
- Social channels are not shown until centrally configured.

### 12. Final CTA and footer

Final statement: `Think deeply. Build rigorously.`

Footer includes organization description, navigation anchors, visible placeholder states for unavailable public channels, the verified GitHub link, and `Toronto Metropolitan University, Toronto, Canada`. It does not imply university endorsement beyond the stated location.

## Mobile composition

1. Compact logo and menu button.
2. Hero copy, primary CTA, secondary CTA, then mathematical motif.
3. Pillars become numbered rows with dividers.
4. Project card and event card become full-width.
5. Metadata labels stack above values; no horizontal scrolling.
6. Membership CTA uses one primary action and one text link.
7. Footer groups become disclosure-free stacked lists so every link remains visible.

## Navigation behaviour

- Desktop links target homepage sections during validation.
- Mobile menu opens below the header and keeps document order logical.
- Escape closes the menu if a scripted disclosure is used; a native disclosure is acceptable if it preserves keyboard behaviour.
- The menu must not cover the focused control or trap page scroll unexpectedly.

## Validation checklist

- QRS purpose clear in the first viewport.
- Project Alpha visible without browsing a projects page.
- No invented dates, results, members, partners, or links.
- One primary action per visual region.
- Gold remains an accent.
- Mobile menu, focus states, skip link, and reduced-motion behaviour work.
- Canvas/mathematical visual can disappear without loss of meaning.

