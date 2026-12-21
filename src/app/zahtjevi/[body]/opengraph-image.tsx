import { ogCard, ogContentType, ogSize } from "@/app/_og/card";
import { bodies, getBody, type Status, statusLabel } from "@/content/bodies";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Status zahtjeva za pristup informacijama";

export function generateStaticParams() {
  return bodies.map((b) => ({ body: b.id }));
}

const tone: Record<Status, { color: string; bg: string }> = {
  odgovoreno: { color: "#2b6a3d", bg: "#e5f0e7" },
  djelomicno: { color: "#7f5300", bg: "#f6ecd8" },
  "ceka-dopunu": { color: "#7f5300", bg: "#f6ecd8" },
  ceka: { color: "#973a2b", bg: "#f6e3df" },
  "nije-odgovorilo": { color: "#973a2b", bg: "#f6e3df" },
  ustupljeno: { color: "#3d4a46", bg: "#e3e8e6" },
};

export default async function Image({ params }: { params: Promise<{ body: string }> }) {
  const body = getBody((await params).body)!;
  return ogCard({
    title: body.name,
    badge: { text: statusLabel[body.status], ...tone[body.status] },
    context: "Zahtjev za pristup informacijama",
  });
}
