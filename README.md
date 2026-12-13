# HDAT FILE — Smart Link Platform

A Netlify-hosted multi-link manager inspired by common creator link-management workflows. It is an original HDAT FILE implementation, not a copy of Link4Sub branding or source code.

## Features
- Admin dashboard with link totals, active links, visits and unlock events.
- Create, edit, search, pause and delete independent public links.
- Per-link destination, title, description, custom slug, optional cover URL, wait duration and up to 8 action URLs.
- Public unlock page at `/l/<slug>`.
- Netlify Functions + Netlify Blobs for shared persistent link data and basic analytics.
- Admin access protected by `ADMIN_PASSWORD` environment variable.

## Deploy to Netlify
1. Push the contents of this project folder to a Git repository.
2. In Netlify, import that repository. Set the publish directory to `.`; functions directory is `netlify/functions` (configured in `netlify.toml`).
3. Add `ADMIN_PASSWORD` as an environment variable and mark it as a secret.
4. Deploy/redeploy. Netlify Blobs is used by the Functions for persistent data.
5. Open the site root and enter the admin password to manage links.

## Important notes
- Keep `ADMIN_PASSWORD` secret. Do not put it in `index.html` or commit it to Git.
- Public task completion is based on opening the configured task URL and waiting the configured duration. It does not independently verify a Follow/Like/Subscribe on TikTok or another external platform.
- Analytics count page views, task-open events and unlock button events reported by the browser. They are basic product metrics, not fraud-proof or identity-level analytics.
- Uploading a cover image by URL is supported; direct file upload, user registration, monetization, and platform-authorized social verification are not included in this build.
