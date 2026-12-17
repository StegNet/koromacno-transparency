# deps (Bun installs) -> build (next build, standalone) -> runtime (Node)
#
# Bun is only the package manager (bun.lock). The app is built and served by
# Node: `next build` with output: "standalone", then `node server.js`. A server
# is needed (not a static export) because Sentry events are tunnelled through
# this site and next.config.ts sets the security headers.

ARG BUN_IMAGE=oven/bun:1.4.4
ARG NODE_IMAGE=node:26-slim

FROM ${BUN_IMAGE} AS bun

FROM ${NODE_IMAGE} AS deps
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /usr/src/app
# ca-certificates: sentry-cli needs them to reach the Sentry API at build time
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates \
    && rm -rf /var/lib/apt/lists/*
COPY package.json bun.lock ./
RUN --mount=type=cache,target=/root/.bun/install/cache \
    bun install --frozen-lockfile

FROM deps AS build
WORKDIR /usr/src/app

ARG VERSION
ARG COMMIT_SHA
ARG SENTRY_ORG
ARG SENTRY_PROJECT
# NEXT_PUBLIC_* are inlined into the bundle at build time, so they are build
# args, not runtime env. Empty values fall back to the defaults in
# src/config/site.ts and src/lib/sentry-shared.ts.
ARG NEXT_PUBLIC_SITE_URL=https://koromacno.stegnet.com
ARG NEXT_PUBLIC_SENTRY_DSN
ARG NEXT_PUBLIC_SENTRY_ENVIRONMENT=production
ARG NEXT_PUBLIC_PUBLISHER_NAME
ARG NEXT_PUBLIC_PUBLISHER_ADDRESS
ARG NEXT_PUBLIC_CONTACT_EMAIL
ARG NEXT_PUBLIC_HOSTING_PROVIDER

COPY . .

# CI=true un-silences the Sentry build plugin. The release name is shared with
# the deploy record in .github/workflows/publish-image.yml.
ENV CI=true \
    NEXT_TELEMETRY_DISABLED=1 \
    SENTRY_ORG=${SENTRY_ORG} \
    SENTRY_PROJECT=${SENTRY_PROJECT} \
    SENTRY_RELEASE=koromacno@${VERSION:-local} \
    NEXT_PUBLIC_APP_VERSION=${VERSION:-local} \
    NEXT_PUBLIC_COMMIT_SHA=${COMMIT_SHA:-local} \
    NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL} \
    NEXT_PUBLIC_SENTRY_DSN=${NEXT_PUBLIC_SENTRY_DSN} \
    NEXT_PUBLIC_SENTRY_ENVIRONMENT=${NEXT_PUBLIC_SENTRY_ENVIRONMENT}

# Unset optional publisher vars when empty, so site.ts shows its placeholders
# instead of a blank. The Sentry token only exists inside this RUN (secret
# mount, never written to a layer).
RUN --mount=type=cache,target=/usr/src/app/.next/cache \
    --mount=type=secret,id=SENTRY_AUTH_TOKEN \
    for v in NEXT_PUBLIC_PUBLISHER_NAME NEXT_PUBLIC_PUBLISHER_ADDRESS \
             NEXT_PUBLIC_CONTACT_EMAIL NEXT_PUBLIC_HOSTING_PROVIDER; do \
      [ -n "$(printenv "$v")" ] || unset "$v"; \
    done; \
    SENTRY_AUTH_TOKEN="$(cat /run/secrets/SENTRY_AUTH_TOKEN 2>/dev/null)" \
    bun run build

FROM ${NODE_IMAGE} AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# The node image ships an unprivileged `node` user (uid 1000).
COPY --from=build --chown=node:node /usr/src/app/.next/standalone ./
COPY --from=build --chown=node:node /usr/src/app/.next/static ./.next/static
COPY --from=build --chown=node:node /usr/src/app/public ./public

USER node
EXPOSE 3000

# No curl/wget in the slim image: probe with Node itself.
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]

CMD ["node", "server.js"]
