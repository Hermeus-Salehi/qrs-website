# Deployment Guide

## Current gate

This design-validation stage is intentionally local-only. Do not publish or change access until the user approves the homepage direction.

## Pre-deployment checklist

1. Obtain explicit design approval.
2. Replace provisional logo crops with official production exports.
3. Resolve public contact, membership, calendar, and social links.
4. Run the production build, lint, and tests.
5. Complete mobile, keyboard, reduced-motion, contrast, link, placeholder, and content audits.
6. Confirm `.openai/hosting.json` contains only the Sites project ID and any approved logical D1/R2 bindings.
7. Confirm no secrets, personal data, temporary files, or local paths are committed.

## Sites workflow after approval

- Build the exact source state that will be published.
- Create or reuse the Sites project and store its project ID in `.openai/hosting.json`.
- Save a version from the validated source commit and build archive.
- Prefer an owner-only private deployment for review.
- Change to shared or public access only with explicit approval.
- Verify the deployed URL and key navigation paths.

## Environment variables

`NEXT_PUBLIC_SITE_URL` controls the absolute canonical base used by the sitemap and social-sharing image metadata. It defaults to `http://localhost:3000` for this local validation stage. Before any approved deployment, set it to the canonical `https://` origin with no trailing path. The expected key is documented in `.env.example`; environment-specific values stay out of source control.

## Rollback

Keep each approved production state as a distinct source commit and saved Sites version. Roll back by deploying the last known-good saved version; do not rewrite published history.
