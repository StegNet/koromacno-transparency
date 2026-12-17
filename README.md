# Koromačno: pristup informacijama

Static website (in Croatian) that publishes freedom-of-information
(*pravo na pristup informacijama*) requests about the Holcim cement plant in
Koromačno, the answers from each public body and the documents received, each
with a short summary.

Built with Next.js (App Router, all pages prerendered), shadcn/ui, Tailwind CSS
and Sentry. Mobile first, no cookies, no analytics, self-hosted fonts.

## Run locally

[Bun](https://bun.sh) is the package manager (`bun.lock`); the app itself runs
on Node.js as usual.

```bash
bun install
cp .env.example .env.local   # fill in what you have
bun run dev                  # next dev on Node
bun run build && bun run start
```

## Before going live

1. Fill in the publisher (data controller), contact e-mail and hosting provider
   in the environment (`NEXT_PUBLIC_PUBLISHER_*`, `NEXT_PUBLIC_CONTACT_EMAIL`,
   `NEXT_PUBLIC_HOSTING_PROVIDER`). The legal pages show placeholders until then.
2. Set `NEXT_PUBLIC_SITE_URL` to the real domain (sitemap, canonical links).
3. Sentry: create a Next.js project in Sentry, then set `NEXT_PUBLIC_SENTRY_DSN`
   (and `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN` for readable stack
   traces). Without a DSN Sentry stays off. Prefer Sentry's EU data region.

## Deploy (Docker Swarm)

Same setup as StegNet/frontpage: a Docker image on GHCR, a Swarm stack behind
Traefik, deploys driven by git tags.

- `Dockerfile`: Bun installs, `next build` (standalone), Node runs `server.js`
  on port 3000 as the unprivileged `node` user, with a health check.
- `docker-compose.prod.yml`: Swarm stack (`deploy:` section, Traefik labels for
  `koromacno.stegnet.com`, zero-downtime `start-first` updates with rollback,
  read-only filesystem).
- `docker-compose.yml`: run the production image locally (`docker compose up --build`).
- `.github/workflows/ci.yml`: lint, typecheck and build on every push and PR,
  plus a test image build.
- `.github/workflows/publish-image.yml`: on a `vX.Y.Z` tag, builds and pushes
  `ghcr.io/stegnet/koromacno-transparency:X.Y.Z` and `:latest`, uploads source
  maps to Sentry, creates a GitHub release and records a Sentry deploy.

Release:

```bash
git tag v1.0.0 && git push origin v1.0.0
```

Then Portainer pulls the new image, or on the Swarm manager:

```bash
docker stack deploy -c docker-compose.prod.yml --with-registry-auth koromacno
```

GitHub settings (Settings → Secrets and variables → Actions):

| Name | Kind | Purpose |
| --- | --- | --- |
| `SENTRY_AUTH_TOKEN` | secret | Source maps, releases, deploy record |
| `NEXT_PUBLIC_SENTRY_DSN` | variable | Sentry DSN (public) |
| `SENTRY_ORG`, `SENTRY_PROJECT` | variable | Optional; default `stegnet` / `koromacno-transparency` |
| `NEXT_PUBLIC_SITE_URL` | variable | Optional; default `https://koromacno.stegnet.com` |
| `NEXT_PUBLIC_PUBLISHER_NAME`, `NEXT_PUBLIC_PUBLISHER_ADDRESS`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_HOSTING_PROVIDER` | variable | Legal pages; placeholders if unset |

`NEXT_PUBLIC_*` values are baked into the image at build time, so changing one
needs a new tag.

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
