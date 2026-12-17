import * as Sentry from "@sentry/nextjs";

import {
  dataCollection,
  dsn,
  environment,
  tracesSampleRate,
} from "@/lib/sentry-shared";

Sentry.init({
  dsn,
  environment,
  enabled: Boolean(dsn),
  dataCollection,
  tracesSampleRate,
  // Receives the browser's events (tunnel: true in instrumentation-client.ts)
  integrations: [Sentry.serveTunnelIntegration()],
});
