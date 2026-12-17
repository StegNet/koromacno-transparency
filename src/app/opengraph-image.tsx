import { ogCard, ogContentType, ogSize } from "./_og/card";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Koromačno: što institucije odgovaraju o tvornici cementa";

export default function Image() {
  return ogCard({
    title: "Što institucije odgovaraju o tvornici cementa u Koromačnu",
    context: "Zahtjevi za pristup informacijama i dobiveni dokumenti",
  });
}
