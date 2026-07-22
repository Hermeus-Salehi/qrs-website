# QRS Web Design System

Status: design-validation specification  
Authority: QRS Brand Identity System v1.0, June 2026  
Scope: homepage and global shell only until approval

## Source discipline

The official colours, typefaces, logo rules, visual language, usage ratios, and application principles below come directly from the Brand Book. Web-specific dimensions such as breakpoints, touch sizes, and the spacing token names are implementation translations of those rules. They are deliberately conservative and must not be presented as new brand identity rules.

## Brand principles

QRS should feel clear, precise, credible, academic, modern, restrained, and built for rigorous quantitative work. The Brand Book summarizes the system through the sequence `Research. Model. Discover. Impact.` and the principles `Show signal. Reduce noise.`

The interface uses:

- generous white space and a visible grid;
- navy as the authority colour;
- white as the dominant field;
- charcoal for primary reading text;
- gold only for key emphasis;
- pale technical blues and cool gray for supporting structure;
- Playfair Display for intellectual/editorial emphasis; and
- Inter for functional clarity.

## Official colour tokens

| Token | Official name | Value | Web role |
| --- | --- | --- | --- |
| `--qrs-blue` | QRS Blue | `#0B3B8C` | Brand authority, headings, primary buttons, dark sections |
| `--qrs-white` | White | `#FFFFFF` | Dominant page field and reversed text |
| `--qrs-soft-blue` | Soft Blue | `#DCE5F4` | Technical diagrams and selected subtle panels |
| `--qrs-pale-blue` | Pale Blue | `#F0F4FA` | Section tint and quiet background |
| `--qrs-charcoal` | Charcoal | `#111111` | Primary body text |
| `--qrs-cool-gray` | Cool Gray | `#E6E9EF` | Dividers, borders, muted UI structure |
| `--qrs-light-gray` | Light Gray | `#F5F6F8` | Alternate background and disabled surfaces |
| `--qrs-gold` | QRS Gold | `#F2B31A` | Controlled highlight, rules, focus accent, single chart signal |

No red token is permitted. Form errors use a charcoal message, a clear text label/icon, and a gold rule so meaning never depends on colour.

### Official usage ratio

The Brand Book recommends approximately 60% white, 20% QRS Blue, 10% charcoal, 6% cool gray, 3% soft/pale blue, and 1% gold. A page does not need to calculate this mechanically, but gold must remain visually scarce.

## Typography hierarchy

### Official families

- Primary: **Playfair Display** for headlines, display copy, and key emphasis. Approved weights: Regular, Italic, Bold, Bold Italic.
- Secondary: **Inter** for body copy, captions, labels, and UI. Approved weights: Light, Regular, Medium, Semi Bold, Bold.

### Brand Book scale

| Role | Typeface | Size / line height |
| --- | --- | --- |
| H1 / display | Playfair Display Bold | 40 / 48 |
| H2 / section | Playfair Display Bold or Regular | 24 / 32 |
| H3 / subsection | Inter Semi Bold or Playfair Display | 16 / 24 |
| Body | Inter Regular / Medium | 11 / 18 |
| Caption | Inter Regular / Light | 9 / 14 |

### Accessible web translation

Print point sizes are translated into fluid web roles while preserving the official hierarchy:

- Hero display: `clamp(3rem, 7vw, 5.25rem)` with 0.96-1.02 line height.
- Page display: `clamp(2.5rem, 5vw, 4rem)` with 1.02 line height.
- Section heading: `clamp(2rem, 3.5vw, 3rem)` with 1.08 line height.
- Card heading: `1.5rem / 1.25`.
- Body large: `1.125rem / 1.7`.
- Body: `1rem / 1.65`.
- Label: `0.75rem / 1.4`, uppercase, 0.12em-0.18em tracking.
- Caption: `0.875rem / 1.5`.

Headlines should be concise. Wide tracking is reserved for labels, navigation metadata, and the full organization descriptor, not long reading text.

## Spacing system

The Brand Book requires strong margins, generous white space, consistent spacing, and clear separation. The web implementation uses a 4px base unit:

| Token | Value | Typical use |
| --- | --- | --- |
| `--space-1` | 4px | Fine optical adjustment |
| `--space-2` | 8px | Icon/text gap |
| `--space-3` | 12px | Compact label gap |
| `--space-4` | 16px | Standard internal gap |
| `--space-5` | 24px | Card internal rhythm |
| `--space-6` | 32px | Component separation |
| `--space-7` | 48px | Compact section spacing |
| `--space-8` | 64px | Standard section spacing |
| `--space-9` | 96px | Large section spacing |
| `--space-10` | 128px | Editorial desktop spacing |

Section spacing is fluid and reduces one step at tablet and mobile widths. Internal components use a smaller scale than the page rhythm.

## Layout grid

The Brand Book explicitly requires alignment to a grid and demonstrates strong left edges, side rails, clean dividers, and asymmetric editorial composition.

- Maximum content width: 1280px.
- Desktop: 12 columns, 24px gutters, 48-64px outer margins.
- Tablet: 8 columns, 20-24px gutters, 32px outer margins.
- Mobile: 4 columns, 16px gutters, 20px outer margins.
- Reading copy: maximum 68 characters per line.
- Cards may span columns, but their internal content shares the page grid.
- The page uses a deliberate navy side rule or numbered eyebrow in selected sections, not on every block.

Avoid a repetitive grid of identical rounded cards. Use editorial bands, rules, asymmetry, and varied spans to create rhythm.

## Navigation system

### Desktop

- White 80px header with a thin cool-gray lower rule.
- Official horizontal QRS lockup aligned left.
- Primary links grouped right: About, Projects, Learn, Events.
- `Join QRS` is the single emphasized action.
- In the validation build, future routes use in-page anchors or visibly disabled/planned states rather than broken pages.
- Active and hover states use a navy label with a restrained gold underline.

### Mobile

- 68px header with crest/wordmark left and a 44px menu control right.
- Opening reveals a full-width white panel beneath the header, not a floating glass card.
- Links retain large tap targets, visible focus, and the same hierarchy as desktop.
- The menu remains usable without animation and respects reduced motion.

## Buttons

Buttons are rectangular and disciplined, with only a small 2px radius.

- Primary: QRS Blue fill, white text, blue border.
- Secondary: white fill, QRS Blue text and border.
- Dark-section secondary: transparent fill, white text, white border.
- Hover: controlled darkening or gold underline, no glow or large transform.
- Focus: 3px pale-blue outline plus 2px QRS Blue offset; on navy, use gold/white contrast.
- Minimum target: 44px high; compact labels remain at least 16px for reading.
- Gold is not used as a large button fill because it is an accent colour.

## Links

- Inline links are QRS Blue, underlined, and increase underline thickness on hover/focus.
- Navigation links do not need persistent underlines but receive a gold rule on interaction.
- External links must say what opens; add `target="_blank"` only when the context benefits and pair it with `rel="noreferrer"`.
- Null or unconfirmed links are hidden rather than rendered as dead controls.

## Cards

Brand Book precedents include event information cards, research summary cards, caption blocks, citation strips, and highlight boxes.

- White or pale-blue field with a 1px cool-gray border.
- 0-4px radius; never pill-shaped content containers.
- No drop shadow by default. A very light shadow is allowed only for an elevated mobile menu.
- Use a gold top rule or one highlighted datum, never a fully gold card.
- Metadata is structured with labels and dividers.
- Project cards emphasize status, research question, method, and next step.
- Event cards emphasize status, type, date state, location state, and registration availability.

## Forms

Complex forms are outside the validation stage. The future form treatment is:

- labels above controls in Inter Medium;
- 48px minimum control height;
- white fields, charcoal text, cool-gray border;
- QRS Blue border and pale-blue ring on focus;
- helper text always visible where needed;
- error text explicit in charcoal with a gold marker and icon, never red and never colour-only;
- no placeholder-only labels; and
- disabled/in-development submissions clearly labelled.

## Icon treatment

- Use simple line icons with consistent 1.5-2px strokes.
- Default navy line on white; reverse white on QRS Blue.
- Gold may mark one key point within an icon.
- Approved subject families include research targets, modeling charts, code, distributions, institutions, calendars, locations, and discovery/impact symbols.
- Keep icons functional. Do not add arbitrary icons to every heading.
- Do not redraw the crest as an icon.

## Image treatment

- Prefer authentic QRS project diagrams, approved team/event photography, notebooks, plots, and documented outputs.
- Do not use generic stock photography or anonymous people at screens.
- Documentary photographs should use natural or restrained monochrome treatment with navy framing and optional small gold accent.
- Maintain sufficient logo contrast and never place a full-colour logo over a busy image.
- Until approved photography exists, use type, grid, rules, and mathematical graphics instead of placeholder photos.

## Mathematical graphic motifs

The Brand Book approves line graphs, bar charts, candlesticks, regression plots, distributions, contour maps, networks, fluid/physics simulations, equations, and monochrome probability maps.

Rules:

- Structure uses QRS Blue and neutral tones.
- Secondary information uses gray.
- One signal may use QRS Gold.
- Axes, labels, and gridlines remain clean and restrained.
- Avoid rainbow palettes, overcrowding, meaningless dashboards, fabricated results, and decorative chartjunk.
- Background motifs must stay subtle enough that text contrast is unaffected.
- A motif should reinforce a real concept in the adjacent content.

## Motion principles

The Brand Book calls for restraint and clarity; motion therefore supports orientation only.

- Interaction transitions: 160-220ms ease-out.
- Menu reveal: maximum 240ms, opacity and small vertical translation only.
- No looping hero animation, parallax, glow, ticker, autoplay media, or animated numerical counters.
- Mathematical canvas graphics are static in the validation build.
- Under `prefers-reduced-motion: reduce`, remove nonessential transitions and all smooth scrolling.

## Responsive behaviour

### Desktop, 1024px and above

- Full horizontal navigation.
- Hero uses an asymmetric 7/5 split with text left and mathematical field right.
- Project and event evidence occupy a 7/5 editorial split.
- Section spacing reaches the upper token range.

### Tablet, 720px-1023px

- Navigation may collapse at 900px to preserve clear logo space.
- Hero becomes a 5/3 or single-column composition depending on available width.
- Card layouts stack while preserving labels and horizontal rules.

### Mobile, below 720px

- Four-column grid with 20px outer margin.
- Single-column reading order.
- Hero display reduces fluidly without truncation.
- Math visual moves below the primary CTA and remains decorative.
- Buttons become full-width only when needed; links retain 44px tap targets.
- Decorative side rails become top rules or short gold markers.

## Accessibility and performance acceptance

- WCAG AA contrast for text and controls.
- Visible keyboard focus on every interactive element.
- Semantic landmarks, correct heading order, skip link, and meaningful control names.
- Page understandable with images, canvas, JavaScript, and animation unavailable.
- Self-host Playfair Display and Inter; use `font-display: swap`.
- Static content first, minimal client JavaScript, no third-party tracking, and no decorative image payload above the fold.

