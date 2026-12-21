export type BodyId = "fzoeu" | "mzozt" | "dirh" | "holcim";

export type Status =
  | "odgovoreno"
  | "djelomicno"
  | "ceka-dopunu"
  | "ceka"
  | "nije-odgovorilo"
  | "ustupljeno";

export type TimelineEvent = {
  date: string; // ISO yyyy-mm-dd
  kind: "zahtjev" | "pozurnica" | "odgovor" | "dopuna" | "zalba" | "ustup";
  label: string;
  note?: string;
};

export type Body = {
  id: BodyId;
  name: string;
  short: string;
  status: Status;
  statusText: string;
  subject: string;
  asked: string[];
  outcome: string[];
  missing: string[];
  timeline: TimelineEvent[];
  drive: string;
  /** A company the request was passed on to, not a public authority. */
  company?: boolean;
  /** A complaint to the Information Commissioner, shown prominently. */
  complaint?: { filed: string; deadline: string; reason: string };
};

export const statusLabel: Record<Status, string> = {
  odgovoreno: "Odgovoreno",
  djelomicno: "Djelomično odgovoreno",
  "ceka-dopunu": "Čeka se odgovor na dopunu",
  ceka: "Čeka se odgovor",
  "nije-odgovorilo": "Nije odgovorilo",
  ustupljeno: "Zaključeno, upućeno Holcimu",
};

/**
 * Legal deadline: 15 days from receipt of the request
 * (čl. 20. st. 1. Zakona o pravu na pristup informacijama), extendable
 * by 15 days with notice (čl. 22.).
 */
export const LEGAL_DEADLINE_DAYS = 15;

export const bodies: Body[] = [
  {
    id: "fzoeu",
    name: "Fond za zaštitu okoliša i energetsku učinkovitost",
    short: "FZOEU",
    status: "ustupljeno",
    statusText:
      "Dokumenti su dostavljeni nakon požurnice. Točke 2. i 3. zahtjeva Fond je 18. prosinca 2026. ustupio društvu Holcim, a na zatraženu dopunu 21. prosinca uputio je na uvid kod Holcima. Rješenje za neudovoljeni dio zahtjeva nije dostavljeno.",
    subject:
      "Preuzimanje i oporaba otpada s lokacije bivšeg PPK Velebit u Gospiću u tvornici Holcim (Hrvatska) d.o.o. u Koromačnu.",
    asked: [
      "Dokumentacija o preuzimanju, prijevozu i oporabi otpada s lokacije PPK Velebit u Gospiću",
      "Prateći listovi za otpad i drugi dokumenti o sljedivosti otpada",
    ],
    outcome: [
      "Fond je 1. prosinca 2026. dostavio Odluku Vlade RH, odluku o produljenju roka, ugovor o usluzi nadzora, dva izvješća nadzora, ispitne izvještaje o uzorcima otpada iz 2024. i elaborate o procjeni opasnih svojstava otpada iz srpnja 2026.",
      "Fond navodi da prateći listovi i drugi dokumenti o sljedivosti nisu dio njegovih poslovnih procesa, nego su u nadležnosti i vlasništvu društva Holcim (Hrvatska) d.o.o., pa ih ne može dostaviti.",
      "Na temelju čl. 21. st. 1. Zakona o pravu na pristup informacijama Fond je 18. prosinca 2026. ustupio zahtjev u dijelu koji se odnosi na točke 2. i 3. društvu Holcim (Hrvatska) d.o.o. na nadležno postupanje. Na zatraženu dopunu odgovorio je 21. prosinca 2026. uputom da se za uvid obratimo Juliji Škoro, voditeljici održivosti u Holcimu. Time je postupak pred Fondom za nas završen, a nastavlja se s Holcimom.",
    ],
    missing: [
      "Rješenje za dio zahtjeva koji nije udovoljen",
    ],
    timeline: [
      { date: "2026-10-30", kind: "zahtjev", label: "Zahtjev poslan e-poštom", note: "Na opću adresu Fonda" },
      { date: "2026-11-29", kind: "pozurnica", label: "Požurnica", note: "Do tada nije zaprimljen odgovor ni obavijest o produljenju roka" },
      { date: "2026-12-01", kind: "odgovor", label: "Odgovor i dokumenti", note: "Službenik za informiranje" },
      { date: "2026-12-01", kind: "dopuna", label: "Zatražena dopuna odgovora", note: "Poslano isti dan kad je stigao odgovor." },
      { date: "2026-12-18", kind: "ustup", label: "Točke 2. i 3. ustupljene Holcimu", note: "Na temelju čl. 21. st. 1. ZPPI-ja; podnositelj je primio kopiju" },
      { date: "2026-12-21", kind: "odgovor", label: "Odgovor na dopunu", note: "Upućuje na uvid kod voditeljice održivosti u Holcimu" },
    ],
    drive: "https://drive.google.com/drive/folders/1FkUsnT6fCiJxrHtM3xQmbhPZ3yAIJ50y",
  },
  {
    id: "mzozt",
    name: "Ministarstvo zaštite okoliša i zelene tranzicije",
    short: "MZOZT",
    status: "ceka-dopunu",
    statusText:
      "Dostavljen je opsežan odgovor, ali bez dijela traženih dokumenata i bez rješenja za dio zahtjeva koji nije udovoljen. Dopuna je zatražena 17. prosinca 2026. i na nju se čeka.",
    subject:
      "Okolišna dozvola, praćenje emisija i gospodarenje otpadom u tvornici cementa Holcim (Hrvatska) d.o.o. u Koromačnu.",
    asked: [
      "Okolišna dozvola i njezine izmjene",
      "Izvješća o praćenju emisija",
      "Mjerenja dioksina, furana i teških metala na ispustu cementne peći",
      "Dokumentacija o pokusnom radu pretkalcinatora",
      "Podaci o obradi otpada",
      "Analize otpada s lokacije PPK Velebit u Gospiću",
    ],
    outcome: [
      "Ministarstvo upućuje na javno objavljene okolišne dozvole i navodi da nakon 7. svibnja 2024. nije zaprimljen novi zahtjev za izmjenu okolišne dozvole za ovo postrojenje.",
      "Dostavljeni su zapisnici dviju sjednica savjetodavnog stručnog povjerenstva iz 2022., podaci o obradi otpada iz sustava e-ONTO za 2023.–2025., obrasci Registra onečišćavanja okoliša za 2023.–2025. i obavijesti operatera iz 2026. (kvarovi mjernih uređaja, mjerenja žive, emisije TOC-a).",
      "Za podatke o kontinuiranim mjerenjima Ministarstvo upućuje na javni informacijski sustav iszz.azo.hr.",
    ],
    missing: [
      "Godišnja izvješća o kontinuiranom mjerenju emisija, izvještaji AST i QAL2 te izvještaji o povremenim mjerenjima za 2024. i 2025.",
      "Izvješća o mjerenjima dioksina, furana i ostalih teških metala od 1. siječnja 2024.",
      "Dokumentacija o pokusnom radu pretkalcinatora",
      "Analize otpada iz Gospića",
      "Rješenje za dio zahtjeva koji nije udovoljen",
    ],
    timeline: [
      { date: "2026-10-30", kind: "zahtjev", label: "Zahtjev poslan e-poštom", note: "Na adresu za pristup informacijama" },
      { date: "2026-12-01", kind: "odgovor", label: "Odgovor i dokumenti", note: "Zamjenik službenika za informiranje" },
      {
        date: "2026-12-17",
        kind: "dopuna",
        label: "Zatražena dopuna odgovora",
        note: "Pet točaka koje nisu riješene, uključujući rješenje za neudovoljeni dio zahtjeva. Poruka je zbog propusta na našoj strani poslana tek 17. prosinca, iako je pripremljena odmah nakon odgovora.",
      },
    ],
    drive: "https://drive.google.com/drive/folders/1jcrv_XEi6tpvjGNGlK6qmS695Di0mVa4",
  },
  {
    id: "dirh",
    name: "Državni inspektorat Republike Hrvatske",
    short: "DIRH",
    status: "nije-odgovorilo",
    statusText:
      "Tijelo nije odgovorilo na zahtjev niti je obavijestilo o produljenju roka.",
    complaint: {
      filed: "2026-12-07",
      deadline: "2027-02-05",
      reason: "šutnje uprave, jer tijelo nije odgovorilo na zahtjev",
    },
    subject:
      "Inspekcijski nadzori nad tvornicom cementa Holcim (Hrvatska) d.o.o. u Koromačnu, Općina Raša.",
    asked: [
      "Zapisnici o inspekcijskim nadzorima zaštite okoliša, zraka i gospodarenja otpadom od 1. siječnja 2024., uključujući nadzor proveden 20. i 21. listopada 2026.",
      "Rješenja, upozorenja, naredbe i drugi akti doneseni u tim nadzorima, akti o pokretanju prekršajnih postupaka te drugostupanjske odluke o žalbama",
      "Obavijesti operatera od 1. siječnja 2025. o prekoračenjima graničnih vrijednosti emisija, kvarovima mjernih uređaja i prekidima prijenosa podataka, osobito za amonijak (NH3) i 7. listopada 2026.",
      "Obavijesti o utvrđenom stanju i poduzetim mjerama upućene podnositeljima predstavki od 1. siječnja 2025., uz anonimizaciju njihovih osobnih podataka",
    ],
    outcome: [
      "Državni inspektorat nije odgovorio na zahtjev niti je obavijestio o produljenju roka. Rok za odluku istekao je 16. studenoga 2026. Ni na požurnicu poslanu 29. studenoga nije stigao odgovor.",
      "Zbog nepostupanja po zahtjevu (tzv. šutnja uprave) 7. prosinca 2026. podnesena je žalba Povjereniku za informiranje. Prema čl. 25. st. 3. Zakona o pravu na pristup informacijama Povjerenik mora donijeti i dostaviti rješenje najkasnije 60 dana od predaje uredne žalbe, dakle do oko 5. veljače 2027.",
    ],
    missing: [],
    timeline: [
      { date: "2026-10-30", kind: "zahtjev", label: "Zahtjev poslan e-poštom", note: "Na adresu za pristup informacijama, elektronički potpisan" },
      { date: "2026-11-29", kind: "pozurnica", label: "Požurnica", note: "Rok za odluku istekao je 16. studenoga; zatražena odluka u roku od tri radna dana" },
      {
        date: "2026-12-07",
        kind: "zalba",
        label: "Žalba Povjereniku za informiranje",
        note: "Zbog šutnje uprave. Rok za odluku Povjerenika: 60 dana od predaje uredne žalbe, do oko 5. 2. 2027.",
      },
    ],
    drive: "https://drive.google.com/drive/folders/1fqfDTGWC_6f0jRMb6Eb3CA3uWJD_4_Uk",
  },
  {
    id: "holcim",
    name: "Holcim (Hrvatska) d.o.o.",
    short: "Holcim",
    company: true,
    status: "ceka",
    statusText:
      "Fond za zaštitu okoliša ustupio je Holcimu dio našeg zahtjeva (točke 2. i 3.) i uputio nas na uvid kod voditeljice održivosti. Uvid još nije obavljen.",
    subject:
      "Dio zahtjeva upućenog Fondu za zaštitu okoliša (točke 2. i 3.) o preuzimanju i oporabi otpada s lokacije bivšeg PPK Velebit u Gospiću.",
    asked: [
      "Prateći listovi za otpad i drugi dokumenti o sljedivosti otpada, koje je Fond naveo kao dokumentaciju u nadležnosti Holcima",
    ],
    outcome: [
      "Holcim (Hrvatska) d.o.o. je trgovačko društvo, a ne tijelo javne vlasti; ovaj dio zahtjeva ustupio mu je Fond za zaštitu okoliša i energetsku učinkovitost 18. prosinca 2026.",
      "Fond nas je 21. prosinca 2026. uputio da se za uvid u dokumentaciju obratimo gospođi Juliji Škoro, voditeljici održivosti u Holcimu. Holcim do sada nije dostavio dokumente.",
    ],
    missing: ["Prateći listovi za otpad i dokumenti o sljedivosti otpada iz Gospića"],
    timeline: [
      { date: "2026-12-18", kind: "ustup", label: "Fond ustupio točke 2. i 3. zahtjeva", note: "Upućeno voditeljici održivosti" },
      { date: "2026-12-21", kind: "ustup", label: "Fond uputio na uvid kod Holcima", note: "Holcim je u kopiji poruke" },
    ],
    drive: "https://drive.google.com/drive/folders/1fqfDTGWC_6f0jRMb6Eb3CA3uWJD_4_Uk",
  },
];

export function getBody(id: string) {
  return bodies.find((b) => b.id === id);
}

export function daysBetween(a: string, b: string) {
  return Math.round(
    (Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86_400_000,
  );
}

export function responseDays(body: Body) {
  const sent = body.timeline.find((e) => e.kind === "zahtjev");
  const answered = body.timeline.find((e) => e.kind === "odgovor");
  if (!sent || !answered) return null;
  return daysBetween(sent.date, answered.date);
}
