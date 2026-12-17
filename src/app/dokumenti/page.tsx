import type { Metadata } from "next";

import { DocumentBrowser } from "@/components/document-browser";
import { Container, PageHeader } from "@/components/page-header";
import { pageIcon } from "@/lib/icons";
import { documents } from "@/content/documents";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Dokumenti",
  description:
    "Svi dokumenti dobiveni zahtjevima za pristup informacijama o tvornici cementa u Koromačnu, s kratkim sažetkom svakoga.",
  path: "/dokumenti",
});

export default function DocumentsPage() {
  return (
    <>
      <PageHeader
        icon={pageIcon["/dokumenti"]}
        title="Dokumenti"
        lead={
          <p>
            {documents.length} dokumenata koje su dostavila tijela javne vlasti,
            od najnovijeg prema najstarijem. Privatni kontakt-podaci osoba koje
            nisu službenici prekriveni su prije objave oznakom StegNet.
          </p>
        }
      />
      <Container>
        <DocumentBrowser docs={documents} />
      </Container>
    </>
  );
}
