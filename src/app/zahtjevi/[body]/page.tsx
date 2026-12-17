import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Correspondence } from "@/components/correspondence";
import { DocumentRow } from "@/components/document-row";
import { Container } from "@/components/page-header";
import { RequestTimeline } from "@/components/request-timeline";
import { StatusBadge } from "@/components/status-badge";
import { bodies, getBody, LEGAL_DEADLINE_DAYS, responseDays } from "@/content/bodies";
import { mailsForBody } from "@/content/correspondence";
import { docsForBody } from "@/content/documents";
import { site } from "@/config/site";
import { daysLabel } from "@/lib/format";

export function generateStaticParams() {
  return bodies.map((b) => ({ body: b.id }));
}

export async function generateMetadata({ params }: PageProps<"/zahtjevi/[body]">): Promise<Metadata> {
  const body = getBody((await params).body);
  if (!body) return {};
  return {
    title: `${body.name}: zahtjev za pristup informacijama`,
    description: body.statusText,
    alternates: { canonical: `/zahtjevi/${body.id}` },
  };
}

export default async function BodyPage({ params }: PageProps<"/zahtjevi/[body]">) {
  const body = getBody((await params).body);
  if (!body) notFound();
  const docs = docsForBody(body.id);
  const days = responseDays(body);
  const mails = mailsForBody(body.id);

  return (
    <Container className="pt-8 sm:pt-12">
      <nav aria-label="Putanja" className="text-sm">
        <Link href="/zahtjevi" className="text-link inline-flex min-h-11 items-center">
          Svi zahtjevi
        </Link>
      </nav>
      <h1 className="mt-2 max-w-[24ch] text-[2rem] font-semibold leading-[1.12] text-ink sm:text-[2.6rem]">
        {body.name}
      </h1>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <StatusBadge status={body.status} />
        {days !== null && (
          <span className="text-[0.95rem] text-muted-ink">
            Odgovor za {daysLabel(days)}
            {days > LEGAL_DEADLINE_DAYS ? ` (zakonski rok je ${LEGAL_DEADLINE_DAYS} dana)` : ""}
          </span>
        )}
      </div>

      <section aria-labelledby="tijek" className="mt-10 rounded-lg border border-line bg-surface p-5 sm:p-8">
        <h2 id="tijek" className="mb-6 text-xl font-semibold text-ink">
          Tijek zahtjeva
        </h2>
        <RequestTimeline body={body} today={site.updated} />
      </section>

      <div className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-12">
        <section aria-labelledby="predmet">
          <h2 id="predmet" className="text-xl font-semibold text-ink">
            Što smo pitali
          </h2>
          <p className="mt-3 text-ink-soft">{body.subject}</p>
          {body.asked.length > 0 && (
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-soft">
              {body.asked.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          )}
        </section>
        <section aria-labelledby="odgovor">
          <h2 id="odgovor" className="text-xl font-semibold text-ink">
            Što je odgovoreno
          </h2>
          <div className="mt-3 space-y-3 text-ink-soft">
            {body.outcome.map((o) => (
              <p key={o}>{o}</p>
            ))}
          </div>
        </section>
      </div>

      {body.missing.length > 0 && (
        <section aria-labelledby="nedostaje" className="mt-12 border-l-2 border-st-part pl-5">
          <h2 id="nedostaje" className="text-xl font-semibold text-ink">
            Što još nedostaje
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-soft">
            {body.missing.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>
      )}

      {mails.length > 0 && (
        <section aria-labelledby="prepiska" className="mt-14">
          <h2 id="prepiska" className="text-2xl font-semibold text-ink">
            Prepiska
          </h2>
          <p className="mt-2 mb-4 max-w-[68ch] text-[0.95rem] text-ink-soft">
            Tekst poruka razmijenjenih s tijelom, onako kako su poslane. Izostavili smo privatne
            kontakt-podatke podnositelja, potpise s kontaktima i standardne izjave o povjerljivosti
            na dnu poruka. Službeni kontakti tijela ostavljeni su.
          </p>
          <Correspondence mails={mails} />
        </section>
      )}

      <section aria-labelledby="dokumenti" className="mt-14">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="dokumenti" className="text-2xl font-semibold text-ink">
            Dostavljeni dokumenti
          </h2>
          <a href={body.drive} className="text-link inline-flex min-h-11 items-center text-[0.95rem]" rel="noopener">
            Mapa na Google Driveu
          </a>
        </div>
        {docs.length > 0 ? (
          <ul>
            {docs.map((d) => (
              <DocumentRow key={d.slug} doc={d} showBody={false} />
            ))}
          </ul>
        ) : (
          <p className="border-t border-line pt-5 text-ink-soft">
            {body.status === "ceka"
              ? "Tijelo još nije dostavilo dokumente."
              : "Dokumenti iz ovog odgovora još nisu objavljeni. Objavit ćemo ih kad uklonimo osobne podatke."}
          </p>
        )}
      </section>
    </Container>
  );
}
