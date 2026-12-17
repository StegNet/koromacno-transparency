import data from "./documents.json";
import type { BodyId } from "./bodies";

export type Category =
  | "odluka"
  | "ugovor"
  | "izvješće"
  | "mjerenje"
  | "obavijest operatera"
  | "zapisnik"
  | "registar";

export type Doc = {
  slug: string;
  body: BodyId;
  title: string;
  docDate: string | null;
  author: string;
  category: Category;
  pages: number;
  summary: string;
  keyFacts: string[];
  file: string;
  format: string;
  bytes: number;
  redactions: number;
  authorityRedacted?: boolean;
  received: string;
};

export const categoryLabel: Record<Category, string> = {
  odluka: "Odluke",
  ugovor: "Ugovori",
  "izvješće": "Izvješća",
  mjerenje: "Mjerenja",
  "obavijest operatera": "Obavijesti operatera",
  zapisnik: "Zapisnici",
  registar: "Registri",
};

export const documents: Doc[] = (data as Doc[]).slice().sort((a, b) =>
  (b.docDate ?? "0000").localeCompare(a.docDate ?? "0000"),
);

export function getDoc(slug: string) {
  return documents.find((d) => d.slug === slug);
}

export function docsForBody(id: BodyId) {
  return documents.filter((d) => d.body === id);
}
