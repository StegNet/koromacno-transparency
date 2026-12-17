/**
 * Site-wide settings. Values marked TODO must be filled in by the publisher
 * before the site goes live: the legal pages read them from here.
 */
export const site = {
  name: "Koromačno: pristup informacijama",
  shortName: "Koromačno dokumenti",
  description:
    "Zahtjevi za pristup informacijama o tvornici cementa u Koromačnu i otpadu iz Gospića: što su institucije odgovorile i koje su dokumente dostavile.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "hr_HR",
  /** Date of the last content update, shown in the footer and legal pages. */
  updated: "2026-12-17",

  /**
   * The publisher is the data controller under the GDPR and the person or
   * organisation responsible for the content.
   * TODO: fill in before launch.
   */
  publisher: {
    name: process.env.NEXT_PUBLIC_PUBLISHER_NAME ?? "[ime i prezime ili naziv nakladnika]",
    address: process.env.NEXT_PUBLIC_PUBLISHER_ADDRESS ?? "[mjesto]",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "[adresa e-pošte za kontakt]",
  },

  /** TODO: name the host once chosen (e.g. Vercel Inc., Hetzner Online GmbH). */
  hosting: process.env.NEXT_PUBLIC_HOSTING_PROVIDER ?? "[pružatelj usluge smještaja]",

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
