import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Read from the project root; next.config.ts traces these files into the
// standalone output for images rendered at request time.
const dir = join(process.cwd(), "src/app/_og/fonts");
const fonts = Promise.all([
  readFile(join(dir, "literata-600-latin.ttf")),
  readFile(join(dir, "literata-600-latin-ext.ttf")),
  readFile(join(dir, "publicsans-450-latin.ttf")),
  readFile(join(dir, "publicsans-450-latin-ext.ttf")),
]);

const c = {
  ground: "#f3f5f4",
  ink: "#18221f",
  soft: "#3d4a46",
  muted: "#56635f",
  line: "#d5dad8",
  sea: "#0a6468",
};

/**
 * The link preview: the site's mark and name, the page title set large in
 * Literata, and one line of context with the address. Plain on purpose.
 */
export async function ogCard({
  title,
  context,
  badge,
}: {
  title: string;
  context?: string;
  badge?: { text: string; color: string; bg: string };
}) {
  const [lat, latExt, ps, psExt] = await fonts;
  const size = title.length > 90 ? 52 : title.length > 55 ? 60 : 72;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: c.ground,
          padding: "64px 72px",
          fontFamily: "Public Sans",
          color: c.ink,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="48" height="48" viewBox="0 0 22 22">
            <rect x="1" y="1" width="20" height="20" rx="3" fill={c.ink} />
            <path
              d="M1 14.5c3.2-1.6 5.4.9 8.3-.4 2.6-1.2 4-3.4 7.2-2.6 1.9.5 3.1 1.6 4.5 1.2V18a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3z"
              fill={c.sea}
            />
          </svg>
          <span style={{ fontFamily: "Literata", fontSize: 32 }}>Koromačno</span>
          <span style={{ fontSize: 26, color: c.muted }}>pristup informacijama</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {badge && (
            <div style={{ display: "flex" }}>
              <span
                style={{
                  fontSize: 26,
                  color: badge.color,
                  background: badge.bg,
                  borderRadius: 999,
                  padding: "6px 20px",
                }}
              >
                {badge.text}
              </span>
            </div>
          )}
          <div
            style={{
              fontFamily: "Literata",
              fontSize: size,
              lineHeight: 1.12,
              maxWidth: 1000,
              letterSpacing: -0.5,
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: `2px solid ${c.line}`,
            paddingTop: 24,
            fontSize: 26,
            color: c.soft,
          }}
        >
          <span style={{ maxWidth: 760 }}>{context ?? ""}</span>
          <span style={{ color: c.sea }}>koromacno.stegnet.com</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Literata", data: lat, weight: 600, style: "normal" },
        { name: "Literata", data: latExt, weight: 600, style: "normal" },
        { name: "Public Sans", data: ps, weight: 400, style: "normal" },
        { name: "Public Sans", data: psExt, weight: 400, style: "normal" },
      ],
    },
  );
}
