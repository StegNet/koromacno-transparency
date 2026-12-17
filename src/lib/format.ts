const months = [
  "siječnja", "veljače", "ožujka", "travnja", "svibnja", "lipnja",
  "srpnja", "kolovoza", "rujna", "listopada", "studenoga", "prosinca",
];

/** 2026-12-01 → "1. prosinca 2026." */
export function formatDate(iso: string | null | undefined) {
  if (!iso) return "bez datuma";
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}. ${months[m - 1]} ${y}.`;
}

/** 2026-12-01 → "1. 12. 2026." */
export function formatDateShort(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}. ${m}. ${y}.`;
}

export function formatBytes(n: number) {
  if (n < 1024 * 1024) return `${Math.max(1, Math.round(n / 1024))} kB`;
  return `${(n / 1024 / 1024).toFixed(1).replace(".", ",")} MB`;
}

export function pagesLabel(n: number, format: string) {
  if (format === "xlsx") return `${n} lista`;
  if (format === "png") return "slika";
  const last = n % 10, last2 = n % 100;
  const word = last === 1 && last2 !== 11 ? "stranica" : last >= 2 && last <= 4 && (last2 < 12 || last2 > 14) ? "stranice" : "stranica";
  return `${n} ${word}`;
}

export function daysLabel(n: number) {
  const last = n % 10, last2 = n % 100;
  return `${n} ${last === 1 && last2 !== 11 ? "dan" : "dana"}`;
}
