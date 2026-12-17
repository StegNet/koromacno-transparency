import data from "./correspondence.json";
import type { BodyId } from "./bodies";

export type MailBlock = { t: "p" | "li" | "ol"; x: string; h?: string };

export type Mail = {
  date: string;
  direction: "in" | "out";
  from: string;
  to: string;
  subject: string;
  blocks: MailBlock[];
  attachments?: string;
};

const all = data as Record<string, Mail[]>;

export function mailsForBody(id: BodyId): Mail[] {
  return all[id] ?? [];
}
