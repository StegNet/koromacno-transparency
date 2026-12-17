"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

import { Container } from "@/components/page-header";
import { Button } from "@/components/ui/button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <Container className="py-20">
      <h1 className="text-[2rem] font-semibold text-ink">Dio stranice se nije učitao</h1>
      <p className="mt-3 max-w-[52ch] text-ink-soft">Greška je zabilježena. Pokušajte ponovno.</p>
      <Button className="mt-6 h-12 px-6" onClick={reset}>
        Pokušaj ponovno
      </Button>
    </Container>
  );
}
