import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/legal-page";
import { pageIcon } from "@/lib/icons";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "O projektu",
  description:
    "Zašto ova stranica postoji, kako su dokumenti dobiveni i obrađeni te kako je korištena umjetna inteligencija.",
  path: "/o-projektu",
});

export default function AboutPage() {
  return (
    <LegalPage
      icon={pageIcon["/o-projektu"]}
      title="O projektu"
      lead={
        <p>
          Stanovnici Koromačna i okolice traže jasne odgovore o radu tvornice
          cementa i o otpadu koji se u njoj obrađuje. Ova stranica okuplja ono
          što su institucije službeno odgovorile.
        </p>
      }
    >
      <h2>Što ovdje nalazite</h2>
      <p>
        Odgovore tijela javne vlasti na zahtjeve za pristup informacijama i
        dokumente koje su ta tijela dostavila. Za svako tijelo prikazujemo kada
        je zahtjev poslan, kada je stigao odgovor i što još nedostaje. Za svaki
        dokument donosimo kratak sažetak.
      </p>

      <h2>Kako smo došli do dokumenata</h2>
      <p>
        Zahtjeve smo poslali na temelju Zakona o pravu na pristup informacijama.
        Svaki građanin to može učiniti: zahtjev se šalje službeniku za
        informiranje tijela javne vlasti, a tijelo mora odlučiti u roku od 15
        dana. Ako tijelo ne odgovori ili odbije zahtjev, može se podnijeti
        žalba Povjereniku za informiranje.
      </p>

      <h2>Kako smo obradili dokumente</h2>
      <ul>
        <li>Dokumenti su objavljeni u cijelosti, onako kako su dostavljeni.</li>
        <li>
          Prije objave prekriveni su privatni kontakt-podaci osoba koje ne
          djeluju kao službenici (bijelo polje s oznakom StegNet; crna polja
          potječu od samih tijela), a iz datoteka su uklonjeni skriveni
          metapodaci. Detalji
          su u <Link href="/privatnost">Politici privatnosti</Link>.
        </li>
        <li>
          Sažeci prenose ono što u dokumentu piše. Tvrdnje iz dokumenta
          pripisujemo njihovu autoru i ne donosimo vlastite zaključke.
        </li>
        <li>
          Isti dokumenti dostupni su i na{" "}
          <a href={site.drive} rel="noopener">Google Driveu</a>, razvrstani po
          tijelima.
        </li>
      </ul>

      <h2 id="ai">Umjetna inteligencija</h2>
      <p>
        Ova stranica djelomično je izrađena pomoću umjetne inteligencije (AI).
        AI alati korišteni su za:
      </p>
      <ul>
        <li>pisanje dijela programskog koda stranice;</li>
        <li>čitanje dokumenata i pripremu sažetaka i ključnih podataka;</li>
        <li>pronalaženje osobnih podataka koje treba prekriti;</li>
        <li>nacrte pravnih tekstova.</li>
      </ul>
      <p>
        Čovjek je pregledao rezultate prije objave, ali AI može pogriješiti.
        Zato uz svaki sažetak stoji izvorni dokument, a pogreške možete{" "}
        <Link href="/ispravci">prijaviti</Link>.
      </p>
    </LegalPage>
  );
}
