import type { MetadataRoute } from "next";

import { site } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Koromačno",
    description: site.description,
    lang: "hr",
    start_url: "/",
    display: "standalone",
    background_color: "#f3f5f4",
    theme_color: "#f3f5f4",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
