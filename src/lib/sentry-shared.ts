import type { ExhaustiveDataCollection } from "@sentry/nextjs";

/**
 * Shared Sentry settings for the browser, Node.js and Edge runtimes.
 *
 * Privacy first: this site has no accounts, so Sentry must not collect
 * personal data. Every data category is decided explicitly (see
 * https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#dataCollection).
 * If you change anything here, update the privacy policy (src/app/privatnost).
 */
export const dataCollection = {
  userInfo: false, // no IP address, id, e-mail or username
  cookies: false,
  httpHeaders: { request: false, response: false },
  httpBodies: [],
  urlQueryParams: false,
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  mcp: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  stackFrameVariables: false,
  frameContextLines: 5,
} satisfies ExhaustiveDataCollection;

/** The DSN is public by design. Add it in the hosting environment. */
export const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

export const environment =
  process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT ?? process.env.NODE_ENV;

/** 100% in development, 10% in production. Lower it if traffic grows. */
export const tracesSampleRate =
  process.env.NODE_ENV === "development" ? 1.0 : 0.1;
