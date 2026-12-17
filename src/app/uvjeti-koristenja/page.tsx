import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/legal-page";
import { pageIcon } from "@/lib/icons";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Uvjeti korištenja",
  description:
    "Uvjeti pod kojima se može koristiti ova stranica i objavljeni dokumenti.",
  path: "/uvjeti-koristenja",
});

export default function TermsPage() {
  return (
    <LegalPage
      icon={pageIcon["/uvjeti-koristenja"]} title="Uvjeti korištenja">
      <p>
        Korištenjem ove stranice prihvaćate ove uvjete. Stranica nema
        registraciju ni korisničke račune i ne naplaćuje se.
      </p>

      <h2>1. Svrha stranice</h2>
      <p>
        Stranica objavljuje odgovore tijela javne vlasti na zahtjeve za
        pristup informacijama i dokumente dobivene tim putem, s kratkim
        sažecima. Svrha je informiranje javnosti o pitanju od javnog interesa.
        Pravne napomene o tome kako čitati sadržaj nalaze se na stranici{" "}
        <Link href="/pravne-napomene">Pravne napomene i impresum</Link> i dio
        su ovih uvjeta.
      </p>

      <h2>2. Korištenje dokumenata</h2>
      <ul>
        <li>
          Dokumente smijete preuzimati, čitati, dijeliti i citirati. Pri
          ponovnoj objavi navedite tijelo javne vlasti koje je dokument
          dostavilo i, po mogućnosti, ovu stranicu kao izvor.
        </li>
        <li>
          Dokumente koje nisu izradila tijela javne vlasti (npr. izvještaje
          laboratorija ili dopise tvrtki) prenosite u cijelosti i bez izmjena
          koje mijenjaju njihovo značenje. Neki od njih na naslovnici navode da
          se smiju umnožavati samo u cijelosti.
        </li>
        <li>
          Ne smijete pokušavati ponovno otkriti prekrivene osobne podatke niti
          ih objavljivati.
        </li>
        <li>
          Ne smijete dokumente ili sažetke mijenjati tako da se nekome pripiše
          tvrdnja koju dokument ne sadrži.
        </li>
      </ul>

      <h2>3. Bez jamstva</h2>
      <p>
        Sadržaj pripremamo pažljivo, ali ne jamčimo da je potpun, bez pogrešaka
        ili uvijek dostupan. Sažeci su informativni; mjerodavan je izvorni
        dokument. Stranicu i sadržaj pružamo „kakvi jesu”.
      </p>

      <h2>4. Ograničenje odgovornosti</h2>
      <p>
        U mjeri u kojoj to dopuštaju propisi Republike Hrvatske, nakladnik ne
        odgovara za štetu nastalu korištenjem stranice ili oslanjanjem na
        sažetke umjesto na izvorne dokumente, kao ni za sadržaj vanjskih
        stranica na koje vode poveznice. Ovo ograničenje ne vrijedi za štetu
        prouzročenu namjerno ili krajnjom nepažnjom.
      </p>

      <h2>5. Zabranjeno ponašanje</h2>
      <p>
        Zabranjeno je ometati rad stranice, pokušavati neovlašteno pristupiti
        poslužitelju ili automatski preuzimati sadržaj u mjeri koja opterećuje
        poslužitelj.
      </p>

      <h2>6. Izmjene uvjeta</h2>
      <p>
        Uvjete možemo izmijeniti. Izmjene vrijede od objave na ovoj stranici, a
        datum važeće verzije naveden je na dnu.
      </p>

      <h2>7. Mjerodavno pravo</h2>
      <p>
        Na ove uvjete primjenjuje se pravo Republike Hrvatske. Za sporove je
        nadležan stvarno nadležni sud prema mjestu nakladnika, osim ako
        propisi o zaštiti potrošača određuju drukčije.
      </p>
    </LegalPage>
  );
}
