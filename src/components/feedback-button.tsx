"use client";

import * as Sentry from "@sentry/nextjs";
import { BugIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

/**
 * Opens Sentry's User Feedback form, for reporting a technical fault on the
 * page. Shown only when Sentry is configured (a DSN is set).
 */
export function FeedbackButton() {
  const ref = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const feedback = Sentry.getFeedback();
    if (!feedback || !ref.current) return;
    const unsubscribe = feedback.attachTo(ref.current);
    setReady(true);
    return unsubscribe;
  }, []);

  return (
    <Button
      ref={ref}
      type="button"
      variant="outline"
      className="min-h-11"
      hidden={!ready}
    >
      <BugIcon aria-hidden className="size-4" />
      Prijavi tehničku grešku
    </Button>
  );
}
