import Link from "next/link";

import { getBody } from "@/content/bodies";
import type { Doc } from "@/content/documents";
import { formatDate, pagesLabel } from "@/lib/format";
import { categoryIcon } from "@/lib/icons";

export function DocumentRow({ doc, showBody = true }: { doc: Doc; showBody?: boolean }) {
  const body = getBody(doc.body);
  const Icon = categoryIcon[doc.category];
  return (
    <li className="group relative border-b border-line py-5 first:border-t">
      <h3 className="flex items-start gap-2.5 font-serif text-[1.15rem] font-semibold leading-snug text-ink">
        <Icon aria-hidden className="mt-1 size-4 shrink-0 text-sea" strokeWidth={1.9} />
        <Link
          href={`/dokumenti/${doc.slug}`}
          className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors after:absolute after:inset-0 group-hover:decoration-sea"
        >
          {doc.title}
        </Link>
      </h3>
      <p className="mt-1 pl-6.5 text-[0.9rem] text-muted-ink">
        {doc.author}, {doc.docDate ? formatDate(doc.docDate) : "bez datuma."}
        {showBody && body ? ` Dostavio ${body.short}, ` : " "}
        {pagesLabel(doc.pages, doc.format)}
      </p>
      <p className="mt-2 line-clamp-3 max-w-[68ch] pl-6.5 text-[0.975rem] text-ink-soft">
        {doc.summary}
      </p>
    </li>
  );
}
