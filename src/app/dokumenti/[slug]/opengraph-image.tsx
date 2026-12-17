import { ogCard, ogContentType, ogSize } from "@/app/_og/card";
import { getBody } from "@/content/bodies";
import { documents, getDoc } from "@/content/documents";
import { formatDate } from "@/lib/format";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Dokument dobiven zahtjevom za pristup informacijama";

export function generateStaticParams() {
  return documents.map((d) => ({ slug: d.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const doc = getDoc((await params).slug)!;
  const body = getBody(doc.body);
  return ogCard({
    title: doc.title,
    context: [doc.docDate ? formatDate(doc.docDate) : null, body ? `dostavio ${body.short}` : null]
      .filter(Boolean)
      .join(", "),
  });
}
