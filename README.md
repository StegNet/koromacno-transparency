# Koromačno: pristup informacijama

Static website (in Croatian) that publishes freedom-of-information
(*pravo na pristup informacijama*) requests about the Holcim cement plant in
Koromačno, the answers from each public body and the documents received, each
with a short summary.

Built with Next.js (App Router, all pages prerendered), shadcn/ui, Tailwind CSS
and Sentry. Mobile first, no cookies, no analytics, self-hosted fonts.

## Run locally

Dependencies are installed with npm; the app itself runs on the
[Bun](https://bun.sh) runtime (the `dev`, `build` and `start` scripts call
`bun --bun next …`), so Bun must be installed on the machine and the host.

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # bun --bun next dev
npm run build && npm start   # production build and server on Bun
```

`@sentry/bun` is a dependency because `@sentry/nextjs` loads it when the server
runs on Bun.

## Before going live

1. Fill in the publisher (data controller), contact e-mail and hosting provider
   in the environment (`NEXT_PUBLIC_PUBLISHER_*`, `NEXT_PUBLIC_CONTACT_EMAIL`,
   `NEXT_PUBLIC_HOSTING_PROVIDER`). The legal pages show placeholders until then.
2. Set `NEXT_PUBLIC_SITE_URL` to the real domain (sitemap, canonical links).
3. Sentry: create a Next.js project in Sentry, then set `NEXT_PUBLIC_SENTRY_DSN`
   (and `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN` for readable stack
   traces). Without a DSN Sentry stays off. Prefer Sentry's EU data region.

## Content

| What | Where |
| --- | --- |
| Public bodies, request dates, status | `src/content/bodies.ts` |
| Document summaries and metadata | `src/content/documents.json` |
| Published (redacted) files | `public/dokumenti/<body>/` |
| Site name, publisher, last update date | `src/config/site.ts` |

To add a document: redact personal data of people who are not acting as
officials (names, signatures, phone numbers, e-mails, number plates, faces),
strip the file's metadata, put it in `public/dokumenti/<body>/`, add an entry to
`documents.json`, and bump `updated` in `src/config/site.ts`.

## Sentry

Set up from Sentry's official Next.js guide (`instrumentation-client.ts`,
`sentry.server.config.ts`, `sentry.edge.config.ts`, `instrumentation.ts`,
`global-error.tsx`, `withSentryConfig`). Enabled: errors, tracing, logs and
metrics (no extra config), browser profiling, the user feedback widget
(anonymous, opened from the footer) and tunnelling through this site's server.
Every `dataCollection` category is switched off, so no personal data is sent.
Session Replay is intentionally off: it stores data in the visitor's browser,
which would require a cookie-consent banner. See `src/lib/sentry-shared.ts`.

## AI

This site was built partly with AI tools (code, summaries, redaction search,
legal drafts), reviewed by a person. The site says so in the footer and on
`/o-projektu`.
