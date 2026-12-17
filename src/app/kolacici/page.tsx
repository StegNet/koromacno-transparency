import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/legal-page";
import { pageIcon } from "@/lib/icons";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Kolačići",
  description:
    "Ova stranica ne koristi kolačiće ni slične tehnologije praćenja.",
  path: "/kolacici",
});

export default function CookiesPage() {
  return (
    <LegalPage
      icon={pageIcon["/kolacici"]} title="Kolačići">
      <p>
        <strong>Ova stranica ne postavlja kolačiće</strong> i ne sprema podatke
        u vaš preglednik (ni u lokalnu pohranu ni u pohranu sesije). Zato vas ne
        pitamo za privolu i nema natpisa o kolačićima.
      </p>
      <p>
        Ne koristimo analitiku, oglase, gumbe društvenih mreža ni ugrađeni
        sadržaj s drugih stranica koji bi mogao postavljati kolačiće treće
        strane. Fontovi se učitavaju s ove stranice, a ne s vanjskih
        poslužitelja.
      </p>
      <p>
        Za otkrivanje tehničkih grešaka koristimo uslugu Sentry, namještenu
        tako da ne koristi kolačiće ni pohranu u pregledniku. Detalji su u{" "}
        <Link href="/privatnost">Politici privatnosti</Link>.
      </p>
      <p>
        Kada otvorite poveznicu na vanjsku stranicu (npr. Google Drive), na
        toj stranici vrijede njezina pravila o kolačićima.
      </p>
      <p>
        Ako ikada uvedemo kolačiće koji nisu nužni za rad stranice, prije
        toga ćemo zatražiti vašu privolu i ažurirati ovu stranicu.
      </p>
    </LegalPage>
  );
}
