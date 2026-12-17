import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/legal-page";
import { pageIcon } from "@/lib/icons";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Pravne napomene i impresum",
  description:
    "Tko objavljuje ovu stranicu, odakle su dokumenti i kako ih treba čitati.",
  path: "/pravne-napomene",
});

export default function LegalNoticePage() {
  const p = site.publisher;
  return (
    <LegalPage
      icon={pageIcon["/pravne-napomene"]} title="Pravne napomene i impresum">
      <h2>Impresum</h2>
      <p>
        <strong>Nakladnik:</strong> {p.name}
        <br />
        <strong>OIB:</strong> {p.oib}
        <br />
        <strong>Sjedište:</strong> {p.address}
        <br />
        <strong>Kontakt:</strong> {p.email}
      </p>
      <p>
        Stranica je nekomercijalna i informativna. Ne objavljuje oglase, ne
        prodaje ništa i ne prikuplja podatke o posjetiteljima u marketinške
        svrhe. Nije povezana ni s jednim tijelom javne vlasti niti s tvrtkama
        koje se spominju u dokumentima.
      </p>

      <h2>Odakle su dokumenti</h2>
      <p>
        Svi objavljeni dokumenti dobiveni su od tijela javne vlasti na temelju
        Zakona o pravu na pristup informacijama (Narodne novine, br. 25/13,
        85/15 i 69/22). Taj zakon jamči pravo na pristup informacijama koje
        posjeduju tijela javne vlasti i pravo na njihovu ponovnu uporabu.
        Dokumente objavljujemo onakve kakve smo ih primili, uz jedinu iznimku:
        prije objave prekriveni su privatni kontakt-podaci fizičkih osoba koje
        ne djeluju kao službenici, i to bijelim poljem s oznakom StegNet (vidi{" "}
        <Link href="/privatnost">Politiku privatnosti</Link>) i uklonjeni su
        skriveni metapodaci datoteka. Zbog toga elektronički potpisi u
        izmijenjenim datotekama više nisu valjani. Izvorne primjerke čuvamo i,
        uz opravdan razlog, dajemo ih na uvid nadležnim tijelima.
      </p>

      <h2>Kako čitati sadržaj</h2>
      <ul>
        <li>
          <strong>Izvorni dokument je mjerodavan.</strong> Sažeci i ključni
          podaci služe lakšem snalaženju. Ako se sažetak i dokument razlikuju,
          vrijedi dokument.
        </li>
        <li>
          <strong>Navodi su pripisani autoru.</strong> Kada dokument sadrži
          tvrdnje operatera, laboratorija ili drugog tijela, sažetak ih
          prenosi kao njihove navode („prema navodima operatera”, „u
          dokumentu se navodi”). Objava ne znači da se s njima slažemo niti da
          smo ih neovisno provjerili.
        </li>
        <li>
          <strong>Bez utvrđivanja odgovornosti.</strong> Ova stranica ne tvrdi
          da je itko počinio kazneno djelo, prekršaj ili drugu povredu
          propisa. O tome odlučuju isključivo nadležna tijela i sudovi. Svaka
          osoba i tvrtka smatra se nedužnom dok se njezina odgovornost ne
          utvrdi pravomoćnom odlukom.
        </li>
        <li>
          <strong>Nije pravni ni stručni savjet.</strong> Sadržaj je
          informativan. Za tumačenje mjernih rezultata, propisa ili dozvola
          obratite se stručnjaku ili nadležnom tijelu.
        </li>
        <li>
          <strong>Stanje na dan objave.</strong> Status zahtjeva prikazuje
          stanje na dan posljednjeg ažuriranja naveden u podnožju stranice.
        </li>
      </ul>

      <h2>Autorska prava i nazivi</h2>
      <p>
        Službeni tekstovi tijela državne vlasti i drugih tijela javne vlasti
        (zakoni, odluke, rješenja i slično) nisu predmet autorskopravne
        zaštite. Drugi dokumenti, primjerice izvještaji laboratorija ili
        dopisi tvrtki, mogu biti zaštićeni pravima svojih autora. Takve
        dokumente objavljujemo u cijelosti, kako smo ih dobili od tijela javne
        vlasti, isključivo radi informiranja javnosti o pitanju od javnog
        interesa. Ako ste nositelj prava i smatrate da objava nije dopuštena,{" "}
        <Link href="/ispravci">javite nam se</Link>.
      </p>
      <p>
        Nazivi tvrtki i proizvoda koriste se samo kako bi se opisalo o kome ili
        čemu dokument govori. Njihova upotreba ne znači povezanost s nositeljem
        naziva ni njegovu potporu.
      </p>
      <p>
        Vlastiti tekstovi ove stranice (sažeci, opisi, pravni tekstovi)
        dostupni su pod licencom{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/deed.hr" rel="noopener">
          Creative Commons Imenovanje 4.0
        </a>
        . Izvorni kod stranice nije dio te licence.
      </p>

      <h2 id="ai">Upotreba umjetne inteligencije</h2>
      <p>
        Stranica je djelomično izrađena uz pomoć umjetne inteligencije. AI alati
        korišteni su za pisanje dijela programskog koda, za pripremu sažetaka i
        ključnih podataka iz dokumenata, za pronalaženje osobnih podataka koje
        treba prekriti i za nacrte pravnih tekstova. Rezultate je pregledao
        čovjek, ali u njima i dalje može biti pogrešaka. Zato je uz svaki
        sažetak dostupan izvorni dokument.
      </p>

      <h2>Vanjske poveznice</h2>
      <p>
        Stranica sadrži poveznice na vanjske stranice, među ostalim na Google
        Drive i stranice tijela javne vlasti. Za njihov sadržaj i obradu
        podataka odgovorni su njihovi vlasnici.
      </p>

      <h2>Ispravci</h2>
      <p>
        Trudimo se da sve bude točno. Ako uočite pogrešku, netočan sažetak ili
        osobni podatak koji je trebalo prekriti, pošaljite nam poruku prema
        uputama na stranici <Link href="/ispravci">Ispravci i uklanjanje
        sadržaja</Link>. Opravdane ispravke objavljujemo bez odgode.
      </p>
    </LegalPage>
  );
}
