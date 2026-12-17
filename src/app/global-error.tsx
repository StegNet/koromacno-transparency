"use client";

// global-error replaces the root layout, so it uses a plain link and inline styles.
/* eslint-disable @next/next/no-html-link-for-pages */

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="hr">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: "3rem 1.5rem", color: "#18221f", background: "#f3f5f4" }}>
        <h1 style={{ fontSize: "1.75rem" }}>Došlo je do greške</h1>
        <p style={{ maxWidth: "52ch", lineHeight: 1.6 }}>
          Stranica se nije uspjela učitati. Greška je automatski zabilježena.
          Osvježite stranicu ili se vratite na početnu.
        </p>
        <p>
          <a href="/" style={{ color: "#0a6468" }}>Početna stranica</a>
        </p>
      </body>
    </html>
  );
}
