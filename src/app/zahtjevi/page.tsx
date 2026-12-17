import type { Metadata } from "next";

import { BodyLedger } from "@/components/body-ledger";
import { Container, PageHeader } from "@/components/page-header";
import { pageIcon } from "@/lib/icons";
import { bodies } from "@/content/bodies";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Status zahtjeva",
  description:
    "Kojim su tijelima javne vlasti poslani zahtjevi za pristup informacijama o Koromačnu, kada su odgovorila i što je dostavljeno.",
  path: "/zahtjevi",
});

export default function RequestsPage() {
  return (
    <>
      <PageHeader
        icon={pageIcon["/zahtjevi"]}
        title="Status zahtjeva po tijelima"
        lead={
          <p>
            Za svako tijelo navodimo kada je zahtjev poslan, je li i kada stigao
            odgovor te što nedostaje. Prema Zakonu o pravu na pristup
            informacijama tijelo odlučuje u roku od 15 dana od zaprimanja
            zahtjeva, a rok može produljiti za još 15 dana uz obavijest
            podnositelju.
          </p>
        }
      />
      <Container>
        <BodyLedger bodies={bodies} />
      </Container>
    </>
  );
}
