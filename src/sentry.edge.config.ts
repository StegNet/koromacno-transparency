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
  integrations: [Sentry.serveTunnelIntegration()],
});
