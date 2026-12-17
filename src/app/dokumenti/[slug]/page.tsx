import {
  ArrowLeftIcon,
  DownloadIcon,
  ExternalLinkIcon,
  ListChecksIcon,
  ScanTextIcon,
  StampIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container, TitleIcon } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { getBody } from "@/content/bodies";
import { categoryLabel, documents, getDoc } from "@/content/documents";
import { formatBytes, formatDate, pagesLabel } from "@/lib/format";
import { categoryIcon } from "@/lib/icons";
import { clip, pageMeta } from "@/lib/meta";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { site } from "@/config/site";

export function generateStaticParams() {
  return documents.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/dokumenti/[slug]">): Promise<Metadata> {
  const doc = getDoc((await params).slug);
  if (!doc) return {};
  return pageMeta({
    title: doc.title,
    description: clip(doc.summary),
    path: `/dokumenti/${doc.slug}`,
    type: "article",
    ownImage: true,
  });
}

const formatName: Record<string, string> = { pdf: "PDF", xlsx: "Excel", png: "PNG slika" };

export default async function DocumentPage({ params }: PageProps<"/dokumenti/[slug]">) {
  const doc = getDoc((await params).slug);
  if (!doc) notFound();
  const body = getBody(doc.body)!;

  const meta: [string, React.ReactNode][] = [
    ["Datum dokumenta", formatDate(doc.docDate)],
    ["Izradio", doc.author],
    [
      "Dostavio",
      <Link key="b" href={`/zahtjevi/${body.id}`} className="text-link">
        {body.name}
      </Link>,
    ],
    ["Zaprimljeno", formatDate(doc.received)],
    ["Vrsta", categoryLabel[doc.category]],
    ["Opseg", pagesLabel(doc.pages, doc.format)],
  ];

  return (
    <Container className="pt-8 sm:pt-12">
      <JsonLd
        data={[
          breadcrumbs([
            ["Dokumenti", "/dokumenti"],
            [doc.title, `/dokumenti/${doc.slug}`],
          ]),
          {
            "@context": "https://schema.org",
            "@type": "DigitalDocument",
            name: doc.title,
            description: doc.summary,
            url: `${site.url}/dokumenti/${doc.slug}`,
            inLanguage: "hr",
            ...(doc.docDate ? { dateCreated: doc.docDate } : {}),
            datePublished: site.updated,
            author: { "@type": "Organization", name: doc.author },
            sourceOrganization: { "@type": "GovernmentOrganization", name: body.name },
            publisher: { "@type": "Organization", name: site.publisher.name, url: site.url },
            encodingFormat: { pdf: "application/pdf", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", png: "image/png" }[doc.format],
            contentUrl: `${site.url}${doc.file}`,
            isAccessibleForFree: true,
          },
        ]}
      />
      <nav aria-label="Putanja" className="text-sm">
        <Link href="/dokumenti" className="text-link inline-flex min-h-11 items-center gap-1.5">
          <ArrowLeftIcon aria-hidden className="size-4" />
          Svi dokumenti
        </Link>
      </nav>
      <article>
        <TitleIcon icon={categoryIcon[doc.category]} className="mt-4" />
        <h1 className="mt-4 max-w-[30ch] text-[1.75rem] font-semibold leading-[1.18] text-ink sm:text-[2.35rem]">
          {doc.title}
        </h1>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_18rem] lg:gap-14">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
              <ScanTextIcon aria-hidden className="size-5 text-sea" strokeWidth={1.75} />
              Sažetak
            </h2>
            <p className="mt-2 max-w-[68ch] text-[1.05rem] leading-[1.7] text-ink-soft">{doc.summary}</p>

            {doc.keyFacts.length > 0 && (
              <>
                <h2 className="mt-8 flex items-center gap-2 text-lg font-semibold text-ink">
                  <ListChecksIcon aria-hidden className="size-5 text-sea" strokeWidth={1.75} />
                  Ključni podaci iz dokumenta
                </h2>
                <ul className="mt-3 max-w-[68ch] divide-y divide-line border-y border-line">
                  {doc.keyFacts.map((f) => (
                    <li key={f} className="py-2.5 text-ink-soft">
                      {f}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <p className="mt-8 max-w-[68ch] text-[0.9rem] text-muted-ink">
              Sažetak je pripremljen uz pomoć umjetne inteligencije i pregledan.
              Mjerodavan je izvorni dokument. Navodi trećih strana prenose se kao
              njihovi navodi.{" "}
              <Link href="/ispravci" className="text-link">
                Prijavite netočnost
              </Link>
              .
            </p>
          </div>

          <aside className="lg:pt-1">
            <Button asChild size="lg" className="h-12 w-full text-base">
              <a href={doc.file} download>
                <DownloadIcon aria-hidden className="size-5" />
                Preuzmi {formatName[doc.format] ?? doc.format.toUpperCase()} ({formatBytes(doc.bytes)})
              </a>
            </Button>
            {doc.format === "pdf" && (
              <a
                href={doc.file}
                target="_blank"
                rel="noopener"
                className="text-link mt-2 flex min-h-11 items-center justify-center gap-1.5 text-[0.95rem]"
              >
                <ExternalLinkIcon aria-hidden className="size-4" />
                Otvori u pregledniku
              </a>
            )}
            <dl className="mt-6 divide-y divide-line border-y border-line text-[0.95rem]">
              {meta.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 py-2.5">
                  <dt className="text-muted-ink">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[0.875rem] leading-relaxed text-muted-ink">
              <StampIcon aria-hidden className="mr-1.5 inline size-4 -translate-y-px text-ink-soft" />
              {doc.redactions > 0
                ? `Na ${doc.redactions === 1 ? "jednom mjestu" : `${doc.redactions} mjesta`} prekrili smo privatne podatke osoba koje ne djeluju kao službenici (bijelo polje s oznakom StegNet). Ostatak dokumenta nije mijenjan.`
                : "Nismo prekrivali ništa u sadržaju dokumenta."}{" "}
              {doc.authorityRedacted
                ? "Crna polja prekrilo je tijelo koje je dokument dostavilo; te smo stranice pretvorili u sliku kako se tekst ispod njih ne bi mogao očitati."
                : null}{" "}
              Skriveni metapodaci uklonjeni su iz datoteke.
            </p>
          </aside>
        </div>
      </article>
    </Container>
  );
}
