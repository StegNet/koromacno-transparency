import Link from "next/link";

import { getBody } from "@/content/bodies";
import type { Doc } from "@/content/documents";
import { formatDate, pagesLabel } from "@/lib/format";

export function DocumentRow({ doc, showBody = true }: { doc: Doc; showBody?: boolean }) {
  const body = getBody(doc.body);
  return (
    <li className="group relative border-b border-line py-5 first:border-t">
      <h3 className="font-serif text-[1.15rem] font-semibold leading-snug text-ink">
        <Link
          href={`/dokumenti/${doc.slug}`}
          className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors after:absolute after:inset-0 group-hover:decoration-sea"
        >
          {doc.title}
        </Link>
      </h3>
      <p className="mt-1 text-[0.9rem] text-muted-ink">
        {doc.author}, {doc.docDate ? formatDate(doc.docDate) : "bez datuma."}
        {showBody && body ? ` Dostavio ${body.short}, ` : " "}
        {pagesLabel(doc.pages, doc.format)}
      </p>
      <p className="mt-2 line-clamp-3 max-w-[68ch] text-[0.975rem] text-ink-soft">
        {doc.summary}
      </p>
    </li>
  );
}
