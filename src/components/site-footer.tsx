import { FolderOpenIcon, ScaleIcon } from "lucide-react";
import Link from "next/link";

import { FeedbackButton } from "@/components/feedback-button";
import { legalNav, site } from "@/config/site";
import { formatDate } from "@/lib/format";
import { pageIcon } from "@/lib/icons";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-12 sm:grid-cols-[1.4fr_1fr] sm:px-8">
        <div className="space-y-4 text-[0.95rem] text-ink-soft">
          <p className="max-w-[52ch]">
            Ova stranica objavljuje dokumente koje su tijela javne vlasti
            dostavila na temelju Zakona o pravu na pristup informacijama.
            Sažeci opisuju što piše u dokumentima i ne utvrđuju ničiju
            odgovornost.
          </p>
          <p className="max-w-[52ch]">
            Stranica je izrađena uz pomoć umjetne inteligencije (AI): dio koda,
            sažetaka i pravnih tekstova pripremljen je pomoću AI alata, a
            čovjek ih je pregledao.{" "}
            <Link href="/o-projektu#ai" className="text-link">
              Više o tome
            </Link>
          </p>
          <p>
            Svi dokumenti su dostupni i na{" "}
            <a href={site.drive} className="text-link inline-flex items-center gap-1.5" rel="noopener">
              <FolderOpenIcon aria-hidden className="size-4" />
              Google Driveu
            </a>
            .
          </p>
          <p className="text-sm text-muted-ink">
            Zadnje ažuriranje: {formatDate(site.updated)}
          </p>
        </div>
        <div>
          <h2 className="mb-3 flex items-center gap-2 font-sans text-sm font-semibold text-ink">
            <ScaleIcon aria-hidden className="size-4 text-sea" />
            Pravne informacije
          </h2>
          <ul className="space-y-0.5">
            {legalNav.map((item) => {
              const Icon = pageIcon[item.href];
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center gap-2.5 text-[0.95rem] text-ink-soft underline-offset-4 hover:text-ink hover:underline"
                  >
                    <Icon aria-hidden className="size-4 text-muted-ink" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4">
            <FeedbackButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
