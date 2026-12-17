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

  // Tracing
  tracesSampleRate,

  // Send events through this site's own server, so ad blockers don't drop
  // them and visitors' browsers never contact Sentry directly.
  tunnel: true,

  integrations: [
    // Session Replay is deliberately NOT enabled: it keeps a buffer in the
    // visitor's sessionStorage and records interactions, which under Croatian
    // and EU ePrivacy rules would require a consent banner. To turn it on, add
    // Sentry.replayIntegration({ maskAllText: true, blockAllMedia: true }),
    // set replaysOnErrorSampleRate, add consent, and update /privatnost and /kolacici.
    // User Feedback widget: no name or e-mail fields, so reports are anonymous.
    Sentry.feedbackIntegration({
      colorScheme: "light",
      autoInject: false,
      showName: false,
      showEmail: false,
      isNameRequired: false,
      isEmailRequired: false,
      enableScreenshot: false,
      showBranding: false,
      triggerLabel: "Prijavi grešku",
      triggerAriaLabel: "Prijavi tehničku grešku na stranici",
      formTitle: "Prijava tehničke greške",
      messageLabel: "Što ne radi?",
      messagePlaceholder:
        "Opišite problem. Ne upisujte osobne podatke.",
      submitButtonLabel: "Pošalji prijavu",
      cancelButtonLabel: "Odustani",
      successMessageText: "Hvala, prijava je poslana.",
      isRequiredLabel: "(obavezno)",
    }),
    // Browser profiling (needs the Document-Policy header from next.config.ts)
    Sentry.browserProfilingIntegration(),
  ],

  // Profiling
  profileSessionSampleRate: tracesSampleRate,
  profileLifecycle: "trace",
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
