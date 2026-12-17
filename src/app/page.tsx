import { BookOpenIcon, FilesIcon, LandmarkIcon } from "lucide-react";
import Link from "next/link";

import { BodyLedger } from "@/components/body-ledger";
import { DocumentRow } from "@/components/document-row";
import { Container } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { bodies } from "@/content/bodies";
import { documents } from "@/content/documents";
import { pageMeta } from "@/lib/meta";
import { site } from "@/config/site";

export const metadata = pageMeta({ description: site.description, path: "/" });

export default function Home() {
  const latest = documents.filter((d) => d.docDate?.startsWith("2026")).slice(0, 5);

  return (
    <>
      <Container className="pb-12 pt-10 sm:pb-16 sm:pt-20">
        <h1 className="max-w-[18ch] text-[2.3rem] font-semibold leading-[1.08] text-ink sm:text-[3.6rem]">
          Što institucije odgovaraju o tvornici cementa u Koromačnu
        </h1>
        <p className="mt-6 max-w-[56ch] text-[1.1rem] leading-relaxed text-ink-soft sm:text-[1.2rem]">
          Zahtjevima za pristup informacijama pitali smo tri tijela javne vlasti
          o preuzimanju otpada iz Gospića na obradu u Koromačno, o okolišnoj dozvoli i
          o mjerenju emisija. Ovdje su njihovi odgovori i{" "}
          {documents.length} dobivenih dokumenata, svaki s kratkim sažetkom.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-12 px-6 text-base">
            <Link href="/dokumenti">
              <FilesIcon aria-hidden className="size-5" />
              Pregledaj dokumente
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 bg-surface px-6 text-base">
            <Link href="/zahtjevi">
              <LandmarkIcon aria-hidden className="size-5" />
              Status zahtjeva
            </Link>
          </Button>
        </div>
      </Container>

      <section aria-labelledby="tijela" className="bg-surface py-12 sm:py-16">
        <Container>
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="tijela" className="flex items-center gap-3 text-[1.75rem] font-semibold text-ink sm:text-[2rem]">
              <LandmarkIcon aria-hidden className="size-7 shrink-0 text-sea" strokeWidth={1.6} />
              Tko je odgovorio i kada
            </h2>
            <p className="max-w-[44ch] text-[0.95rem] text-muted-ink">
              Zakonski rok za odgovor je 15 dana od zaprimanja zahtjeva, uz
              mogućnost produljenja za još 15 dana.
            </p>
          </div>
          <BodyLedger bodies={bodies} />
        </Container>
      </section>

      <section aria-labelledby="novo" className="py-12 sm:py-16">
        <Container>
          <h2 id="novo" className="mb-6 flex items-center gap-3 text-[1.75rem] font-semibold text-ink sm:text-[2rem]">
            <FilesIcon aria-hidden className="size-7 shrink-0 text-sea" strokeWidth={1.6} />
            Dokumenti iz 2026.
          </h2>
          <ul>
            {latest.map((d) => (
              <DocumentRow key={d.slug} doc={d} />
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/dokumenti" className="text-link inline-flex min-h-11 items-center">
              Svih {documents.length} dokumenata
            </Link>
          </p>
        </Container>
      </section>

      <section aria-labelledby="kontekst" className="border-t border-line py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 sm:grid-cols-[1fr_1.3fr] sm:gap-16">
            <h2 id="kontekst" className="flex items-start gap-3 text-[1.75rem] font-semibold text-ink sm:text-[2rem]">
              <BookOpenIcon aria-hidden className="mt-1.5 size-7 shrink-0 text-sea" strokeWidth={1.6} />
              Kako čitati ove dokumente
            </h2>
            <div className="space-y-4 text-ink-soft">
              <p>
                Dokumente su izradila tijela javne vlasti, operater tvornice ili
                laboratoriji, a dostavila su ih tijela javne vlasti. Objavljujemo
                ih kakvi jesu, uz uklonjene osobne podatke.
              </p>
              <p>
                Sažeci prenose ono što u dokumentu piše i navode tko što tvrdi.
                Ne donose zaključke o zakonitosti ili odgovornosti bilo koje
                osobe ili tvrtke. Za točno značenje uvijek je mjerodavan izvorni
                dokument.
              </p>
              <p>
                Uočili ste pogrešku u sažetku?{" "}
                <Link href="/ispravci" className="text-link">
                  Pošaljite ispravak
                </Link>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
