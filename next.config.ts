import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=(), browsing-topics=()",
  },
  // Needed by Sentry browser profiling
  { key: "Document-Policy", value: "js-profiling" },
];

const nextConfig: NextConfig = {
  // Self-contained server in .next/standalone for the Docker image.
  output: "standalone",
  // Fonts read with fs by the Open Graph image routes.
  outputFileTracingIncludes: {
    "/**/opengraph-image": ["./src/app/_og/fonts/*.ttf"],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default withSentryConfig(nextConfig, {
  org: "stegnet",
  project: "koromacno-transparency",

  // Source maps are uploaded only when SENTRY_AUTH_TOKEN is set (in CI/hosting).
  authToken: process.env.SENTRY_AUTH_TOKEN,
  widenClientFileUpload: true,

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // Set by the Dockerfile (koromacno@<version>); the deploy is recorded with
  // the same name in .github/workflows/publish-image.yml.
  release: { name: process.env.SENTRY_RELEASE },
});
