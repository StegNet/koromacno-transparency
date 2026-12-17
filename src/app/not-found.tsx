import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Stranica ne postoji",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Container className="py-20">
      <h1 className="text-[2rem] font-semibold text-ink">Stranica ne postoji</h1>
      <p className="mt-3 max-w-[52ch] text-ink-soft">
        Adresa je možda pogrešno upisana ili je dokument premješten. Svi
        dokumenti su na popisu.
      </p>
      <p className="mt-6">
        <Link href="/dokumenti" className="text-link inline-flex min-h-11 items-center">
          Idi na popis dokumenata
        </Link>
      </p>
    </Container>
  );
}
