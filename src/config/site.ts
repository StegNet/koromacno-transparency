/**
 * Site-wide settings, hardcoded on purpose: NEXT_PUBLIC_* env vars would be
 * baked in at build time anyway. The legal pages read them from here.
 */
export const site = {
  name: "Koromačno: pristup informacijama",
  shortName: "Koromačno dokumenti",
  description:
    "Zahtjevi za pristup informacijama o tvornici cementa u Koromačnu i otpadu iz Gospića: što su institucije odgovorile i koje su dokumente dostavile.",
  url: "https://koromacno.stegnet.com",
  locale: "hr_HR",
  /** Date of the last content update, shown in the footer and legal pages. */
  updated: "2026-12-21",

  /**
   * The publisher is the data controller under the GDPR and the
   * organisation responsible for the content. Only the town is shown, not
   * the street address.
   */
  publisher: {
    name: "Udruga za digitalne tehnologije StegNet",
    oib: "58269598155",
    address: "Labin",
    email: "data-protection@stegnet.com",
  },

  /** The site is self-hosted in Docker on a virtual server rented from this provider. */
  hosting: "Hetzner Online GmbH, Njemačka",

  drive: "https://drive.google.com/drive/folders/1fqfDTGWC_6f0jRMb6Eb3CA3uWJD_4_Uk",
} as const;

export const nav = [
  { href: "/zahtjevi", label: "Zahtjevi" },
  { href: "/dokumenti", label: "Dokumenti" },
  { href: "/o-projektu", label: "O projektu" },
] as const;

export const legalNav = [
  { href: "/pravne-napomene", label: "Pravne napomene i impresum" },
  { href: "/privatnost", label: "Politika privatnosti" },
  { href: "/uvjeti-koristenja", label: "Uvjeti korištenja" },
  { href: "/kolacici", label: "Kolačići" },
  { href: "/ispravci", label: "Ispravci i uklanjanje sadržaja" },
] as const;
