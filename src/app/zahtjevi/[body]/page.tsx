import {
  ArrowLeftIcon,
  CalendarClockIcon,
  CircleAlertIcon,
  FileQuestionMarkIcon,
  FilesIcon,
  FolderOpenIcon,
  type LucideIcon,
  MailsIcon,
  MessageSquareTextIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ComplaintNotice } from "@/components/complaint-notice";
import { Correspondence } from "@/components/correspondence";
import { DocumentRow } from "@/components/document-row";
import { Container, TitleIcon } from "@/components/page-header";
import { RequestTimeline } from "@/components/request-timeline";
import { StatusBadge } from "@/components/status-badge";
import { bodies, getBody, LEGAL_DEADLINE_DAYS, responseDays, statusLabel } from "@/content/bodies";
import { mailsForBody } from "@/content/correspondence";
import { docsForBody } from "@/content/documents";
import { site } from "@/config/site";
import { clip, pageMeta } from "@/lib/meta";
import { bodyIcon } from "@/lib/icons";
import { JsonLd, breadcrumbs } from "@/components/json-ld";

export function generateStaticParams() {
  return bodies.map((b) => ({ body: b.id }));
}

export async function generateMetadata({ params }: PageProps<"/zahtjevi/[body]">): Promise<Metadata> {
  const body = getBody((await params).body);
  if (!body) return {};
  return pageMeta({
    title: `${body.name}: zahtjev za pristup informacijama`,
    description: clip(`${statusLabel[body.status]}. ${body.statusText}`),
    path: `/zahtjevi/${body.id}`,
    ownImage: true,
  });
}

export default async function BodyPage({ params }: PageProps<"/zahtjevi/[body]">) {
  const body = getBody((await params).body);
  if (!body) notFound();
  const docs = docsForBody(body.id);
  const days = responseDays(body);
  const mails = mailsForBody(body.id);

  return (
    <Container className="pt-8 sm:pt-12">
      <JsonLd
        data={breadcrumbs([
          ["Status zahtjeva", "/zahtjevi"],
          [body.name, `/zahtjevi/${body.id}`],
        ])}
      />
      <nav aria-label="Putanja" className="text-sm">
        <Link href="/zahtjevi" className="text-link inline-flex min-h-11 items-center gap-1.5">
          <ArrowLeftIcon aria-hidden className="size-4" />
          Svi zahtjevi
        </Link>
      </nav>
      <TitleIcon icon={bodyIcon(body)} className="mt-4" />
      <h1 className="mt-4 max-w-[24ch] text-[2rem] font-semibold leading-[1.12] text-ink sm:text-[2.6rem]">
        {body.name}
      </h1>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <StatusBadge status={body.status} />
        {days !== null && (
          <span className="text-[0.95rem] text-muted-ink">
            Odgovor nakon {days} dana
            {days > LEGAL_DEADLINE_DAYS ? ` (zakonski rok je ${LEGAL_DEADLINE_DAYS} dana)` : ""}
          </span>
        )}
      </div>

      {body.complaint && (
        <div className="mt-8">
          <ComplaintNotice complaint={body.complaint} />
        </div>
      )}

      <section aria-labelledby="tijek" className="mt-10 rounded-lg border border-line bg-surface p-5 sm:p-8">
        <H2 id="tijek" icon={CalendarClockIcon} className="mb-6">
          Tijek zahtjeva
        </H2>
        <RequestTimeline body={body} today={site.updated} />
      </section>

      <div className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-12">
        <section aria-labelledby="predmet">
          <H2 id="predmet" icon={FileQuestionMarkIcon}>
            Što smo pitali
          </H2>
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
          <H2 id="odgovor" icon={MessageSquareTextIcon}>
            Što je odgovoreno
          </H2>
          <div className="mt-3 space-y-3 text-ink-soft">
            {body.outcome.map((o) => (
              <p key={o}>{o}</p>
            ))}
          </div>
        </section>
      </div>

      {body.missing.length > 0 && (
        <section aria-labelledby="nedostaje" className="mt-12 border-l-2 border-st-part pl-5">
          <H2 id="nedostaje" icon={CircleAlertIcon}>
            Što još nedostaje
          </H2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-soft">
            {body.missing.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </section>
      )}

      {mails.length > 0 && (
        <section aria-labelledby="prepiska" className="mt-14">
          <H2 id="prepiska" icon={MailsIcon} large>
            Prepiska
          </H2>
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
          <H2 id="dokumenti" icon={FilesIcon} large>
            Dostavljeni dokumenti
          </H2>
          <a href={body.drive} className="text-link inline-flex min-h-11 items-center gap-1.5 text-[0.95rem]" rel="noopener">
            <FolderOpenIcon aria-hidden className="size-4" />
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
            {body.status === "ceka" || body.status === "nije-odgovorilo"
              ? body.company
                ? "Društvo još nije dostavilo dokumente."
                : "Tijelo još nije dostavilo dokumente."
              : "Dokumenti iz ovog odgovora još nisu objavljeni. Objavit ćemo ih kad uklonimo osobne podatke."}
          </p>
        )}
      </section>
    </Container>
  );
}

function H2({
  id,
  icon: Icon,
  large = false,
  className = "",
  children,
}: {
  id: string;
  icon: LucideIcon;
  large?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className={`flex items-center gap-2.5 font-semibold text-ink ${large ? "text-2xl" : "text-xl"} ${className}`}
    >
      <Icon aria-hidden className={`${large ? "size-6" : "size-5"} shrink-0 text-sea`} strokeWidth={1.75} />
      {children}
    </h2>
  );
}
