import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/legal-page";
import { pageIcon } from "@/lib/icons";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Politika privatnosti",
  description:
    "Koje osobne podatke ova stranica obrađuje, zašto i koja su vaša prava.",
  path: "/privatnost",
});

export default function PrivacyPage() {
  const p = site.publisher;
  return (
    <LegalPage
      icon={pageIcon["/privatnost"]}
      title="Politika privatnosti"
      lead={
        <p>
          Ukratko: nemamo korisničke račune, kolačiće, analitiku ni oglase.
          Obrađujemo samo ono što je nužno da stranica radi i da otkrijemo
          tehničke greške. Osobne podatke u objavljenim dokumentima svodimo na
          najmanju moguću mjeru.
        </p>
      }
    >
      <p>
        Ova politika objašnjava kako se obrađuju osobni podaci u skladu s
        Općom uredbom o zaštiti podataka (Uredba (EU) 2016/679, „GDPR”) i
        Zakonom o provedbi Opće uredbe o zaštiti podataka (Narodne novine, br.
        42/18).
      </p>

      <h2>1. Voditelj obrade</h2>
      <p>
        {p.name}, OIB {p.oib}, {p.address}. Kontakt za sva pitanja o zaštiti podataka:{" "}
        {p.email}.
      </p>

      <h2>2. Podaci posjetitelja stranice</h2>
      <h3>2.1. Tehnički zapisi poslužitelja</h3>
      <p>
        Stranicu poslužujemo sami, na virtualnom poslužitelju koji udruga
        unajmljuje od pružatelja {site.hosting}; podaci ostaju u Europskoj
        uniji. Kada otvorite stranicu, poslužitelj automatski bilježi tehničke
        podatke: IP adresu, vrijeme pristupa, zatraženu adresu, preglednik i
        operativni sustav. To je nužno da bi se stranica prikazala i
        zaštitila od zlouporabe. Pružatelj poslužitelja djeluje kao izvršitelj
        obrade na temelju ugovora o obradi podataka.
      </p>
      <ul>
        <li><strong>Pravna osnova:</strong> legitimni interes za sigurnim i ispravnim radom stranice (čl. 6. st. 1. t. (f) GDPR-a).</li>
        <li><strong>Rok čuvanja:</strong> najviše 30 dana, nakon čega se zapisi brišu.</li>
      </ul>

      <h3>2.2. Otkrivanje tehničkih grešaka (Sentry)</h3>
      <p>
        Za otkrivanje i ispravljanje grešaka koristimo uslugu Sentry (Functional
        Software, Inc., SAD). Kada se na stranici dogodi greška ili kada se
        mjeri brzina učitavanja, šalje se tehnički izvještaj: opis greške,
        adresa stranice, vrsta preglednika i uređaja, vremena učitavanja i
        tijek izvođenja programa.
      </p>
      <p>Sentry je namješten tako da prikuplja što manje podataka:</p>
      <ul>
        <li>ne bilježi IP adresu, identitet korisnika, kolačiće, zaglavlja zahtjeva, parametre u adresi ni sadržaj obrazaca;</li>
        <li>izvještaji idu preko našeg poslužitelja, pa vaš preglednik ne komunicira izravno sa Sentryjem;</li>
        <li>ne snima sesije (Session Replay je isključen) i ne sprema ništa u vaš preglednik;</li>
        <li>mjerenje brzine provodi se samo na uzorku posjeta.</li>
      </ul>
      <p>
        Ako sami pošaljete prijavu tehničke greške putem obrasca u podnožju,
        Sentry primi tekst koji upišete. Obrazac ne traži ime ni e-poštu.
        Molimo da u njega ne upisujete osobne podatke.
      </p>
      <ul>
        <li><strong>Pravna osnova:</strong> legitimni interes za ispravnim radom stranice (čl. 6. st. 1. t. (f) GDPR-a).</li>
        <li><strong>Rok čuvanja:</strong> do 90 dana, prema postavkama usluge Sentry.</li>
        <li>
          <strong>Prijenos izvan EU-a:</strong> Sentry može obrađivati podatke
          u SAD-u. Prijenos se temelji na Okviru za privatnost podataka EU-a i
          SAD-a (EU-U.S. Data Privacy Framework) i standardnim ugovornim
          klauzulama Europske komisije.
        </li>
      </ul>

      <h3>2.3. Što ne radimo</h3>
      <p>
        Ne koristimo kolačiće, alate za analitiku, oglasne mreže, gumbe
        društvenih mreža ni fontove s tuđih poslužitelja. Fontovi se učitavaju
        s ove stranice. Više na stranici <Link href="/kolacici">Kolačići</Link>.
      </p>

      <h3>2.4. Kada nam pišete</h3>
      <p>
        Ako nam pošaljete e-poruku (npr. zahtjev za ispravak), obrađujemo vašu
        adresu e-pošte i sadržaj poruke samo kako bismo odgovorili i riješili
        zahtjev (čl. 6. st. 1. t. (f) GDPR-a, a kod zahtjeva iz GDPR-a t. (c)).
        Poruke čuvamo dok je to potrebno za rješavanje zahtjeva i dokazivanje
        da je riješen, najdulje tri godine.
      </p>

      <h3>2.5. Google Drive</h3>
      <p>
        Dokumenti su dostupni i u mapi na Google Driveu. Ako otvorite tu
        poveznicu, napuštate ovu stranicu, a obradu podataka obavlja Google
        prema vlastitim pravilima privatnosti.
      </p>

      <h2>3. Osobni podaci u objavljenim dokumentima</h2>
      <p>
        Dokumenti koje objavljujemo dobiveni su od tijela javne vlasti i mogu
        sadržavati imena osoba. Prije objave pregledali smo svaki dokument i
        postupili ovako:
      </p>
      <ul>
        <li>
          <strong>Prekrili smo mi:</strong> privatne brojeve mobitela i druge
          privatne kontakt-podatke fizičkih osoba koje ne djeluju kao
          službenici (osobne brojeve mobitela, privatne adrese e-pošte i kućne
          adrese). Takva mjesta prekrivena su bijelim poljem s oznakom
          StegNet, tako da se uvijek vidi što smo prekrili mi. Uklonjeni su i
          skriveni metapodaci datoteka.
        </li>
        <li>
          <strong>Crna polja</strong> potječu od tijela koje je dokument
          dostavilo i ostavljena su kako jesu. Ako je tijelo podatak prekrilo
          samo vizualno (pa je tekst ispod i dalje bio dostupan), takvu smo
          stranicu pretvorili u sliku kako se prekriveni podatak ne bi mogao
          očitati.
        </li>
        <li>
          <strong>Nije prekriveno:</strong> imena, potpisi i službeni kontakti
          dužnosnika i službenika te članova stručnog povjerenstva u upravnom
          postupku, imena članova uprave trgovačkih društava, imena i
          poslovni kontakti zaposlenika tvrtki i laboratorija u njihovoj
          poslovnoj ulozi te podaci o pravnim osobama.
        </li>
      </ul>
      <p>
        Pravna osnova za objavu preostalih podataka je javni interes za
        transparentnost postupanja tijela javne vlasti u pitanjima zaštite
        okoliša i legitimni interes javnosti da bude informirana (čl. 6. st.
        1. t. (f) i čl. 85. GDPR-a). Ako se vaše ime nalazi u dokumentu i
        smatrate da ga treba ukloniti, javite nam se. Svaki zahtjev
        razmatramo pojedinačno i bez odgode.
      </p>

      <h2>4. Vaša prava</h2>
      <p>U vezi sa svojim osobnim podacima imate pravo:</p>
      <ul>
        <li>na pristup podacima i kopiju podataka (čl. 15. GDPR-a);</li>
        <li>na ispravak netočnih podataka (čl. 16.);</li>
        <li>na brisanje (čl. 17.) i ograničenje obrade (čl. 18.);</li>
        <li>na prigovor obradi koja se temelji na legitimnom interesu (čl. 21.).</li>
      </ul>
      <p>
        Zahtjev pošaljite na {p.email}. Odgovorit ćemo bez nepotrebnog
        odgađanja, a najkasnije u roku od mjesec dana. Imate i pravo podnijeti
        prigovor nadzornom tijelu: Agencija za zaštitu osobnih podataka,
        Selska cesta 136, 10000 Zagreb,{" "}
        <a href="https://azop.hr" rel="noopener">azop.hr</a>.
      </p>

      <h2>5. Izmjene</h2>
      <p>
        Ovu politiku ažuriramo kada se promijeni način rada stranice. Datum
        važeće verzije naveden je na dnu stranice.
      </p>
    </LegalPage>
  );
}
