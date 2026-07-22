# Maintenance Guide

The site is designed so routine content updates happen in `content/`, not in page components.

## Add or update a project

1. Open `content/projects.ts`.
2. Copy an existing project object.
3. Give it a unique lowercase hyphenated `slug`.
4. Fill verified fields only.
5. Use `null`, an empty array, or an explicit placeholder state for missing information.
6. Set `featured: true` for only the project intended for homepage prominence.
7. Run the validation commands.

## Add or update an event

1. Open `content/events.ts`.
2. Use ISO dates (`YYYY-MM-DD`) only when confirmed.
3. Include timezone context in display logic when times become available.
4. Keep registration and calendar links `null` until public and tested.
5. Mark unconfirmed programming as `in-development` or `to-be-announced`.

## Update a public link

1. Open `content/site.ts`.
2. Add the verified full `https://` URL once.
3. Leave unavailable links as `null`.
4. Do not paste the same URL directly into a component.

## Add a person, resource, or partner later

Create the corresponding typed content file using [CONTENT-MODEL.md](CONTENT-MODEL.md). Components must filter out people without publication approval and partners without confirmed/approved status.

## Replace a photo or logo

- Put approved optimized assets in `public/`.
- Use stable descriptive filenames.
- Add concise alt text for meaningful images.
- Keep decorative imagery hidden from assistive technology.
- Preserve official logo proportions and clear space.

## Hide incomplete content

Do not delete useful draft data. Set its status to `in-development`, `planned`, or `archived`, or keep its link `null`. Rendering logic should hide unavailable actions while showing truthful status copy.

## Before publishing an update

- Confirm all names, dates, links, statuses, and permissions.
- Confirm no Brand Book example content was mistaken for real data.
- Run build, lint, and tests.
- Check keyboard focus and mobile layout.
- Check every external link and placeholder.

