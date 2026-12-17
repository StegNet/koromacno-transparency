import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The site mark on a solid tile, for home-screen icons. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#18221f" }}>
        <svg width="180" height="180" viewBox="1 1 20 20">
          <rect x="1" y="1" width="20" height="20" fill="#18221f" />
          <path
            d="M1 14.5c3.2-1.6 5.4.9 8.3-.4 2.6-1.2 4-3.4 7.2-2.6 1.9.5 3.1 1.6 4.5 1.2V21H1z"
            fill="#0a6468"
          />
        </svg>
      </div>
    ),
    size,
  );
}
