import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { pageIcon } from "@/lib/icons";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Ispravci i uklanjanje sadržaja",
  description:
    "Kako zatražiti ispravak sažetka, uklanjanje osobnog podatka ili objavu odgovora.",
  path: "/ispravci",
});

export default function CorrectionsPage() {
  const email = site.publisher.email;
  return (
    <LegalPage
      icon={pageIcon["/ispravci"]}
      title="Ispravci i uklanjanje sadržaja"
      lead={<p>Ako nešto nije točno ili nije trebalo biti objavljeno, želimo to znati.</p>}
    >
      <h2>Što nam možete poslati</h2>
      <ul>
        <li><strong>Ispravak sažetka</strong> koji netočno prenosi sadržaj dokumenta.</li>
        <li><strong>Zahtjev za uklanjanje osobnog podatka</strong> koji smo propustili prekriti, ili prigovor na objavu vašeg imena.</li>
        <li><strong>Odgovor ili očitovanje</strong> osobe, tijela ili tvrtke na koje se dokument odnosi. Uz suglasnost objavit ćemo ga uz dokument.</li>
        <li><strong>Prigovor nositelja autorskog prava.</strong></li>
        <li><strong>Novi status zahtjeva</strong>, ako ste tijelo javne vlasti i dostavili ste odgovor koji ovdje nije prikazan.</li>
      </ul>

      <h2>Kako</h2>
      <p>
        Pišite na <strong>{email}</strong>. Navedite poveznicu na dokument ili
        stranicu, što smatrate netočnim ili spornim i, ako je moguće, ispravan
        podatak. Za uklanjanje osobnog podatka navedite stranicu dokumenta na
        kojoj se nalazi.
      </p>

      <h2>Što slijedi</h2>
      <ul>
        <li>Potvrdu primitka šaljemo u pravilu u roku od tri radna dana.</li>
        <li>
          Osobni podatak koji je očito trebalo prekriti uklanjamo odmah po
          provjeri, a dokument privremeno skidamo dok ga ne ispravimo.
        </li>
        <li>
          Opravdane ispravke sažetaka objavljujemo bez odgode i uz dokument
          bilježimo da je sažetak ispravljen.
        </li>
        <li>Na zahtjeve iz Opće uredbe o zaštiti podataka odgovaramo najkasnije u roku od mjesec dana.</li>
      </ul>
    </LegalPage>
  );
}
