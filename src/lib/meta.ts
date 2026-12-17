import type { Metadata } from "next";

import { site } from "@/config/site";

/** Cut text to about `max` characters at a word boundary, for meta descriptions. */
export function clip(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "")}…`;
}

/**
 * Title, description, canonical URL, Open Graph and Twitter tags for one page.
 * Next.js replaces (does not merge) the layout's openGraph object, so every
 * page sets it in full here; the preview image comes from the nearest
 * opengraph-image file.
 */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  ownImage = false,
}: {
  title?: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** The route has its own opengraph-image file; otherwise use the site's. */
  ownImage?: boolean;
}): Metadata {
  const ogTitle = title ?? site.name;
  // A page's openGraph object hides the root opengraph-image file, so name it.
  const images = ownImage
    ? undefined
    : [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }];
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: site.locale,
      siteName: site.name,
      title: ogTitle,
      description,
      url: path,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      ...(images ? { images } : {}),
    },
  };
}
