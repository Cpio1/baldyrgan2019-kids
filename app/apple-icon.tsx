import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#DFF3FB" }}>
        <svg width="150" height="150" viewBox="0 0 48 48">
          <path d="M4 36c8-4 12 2 20-1s12-4 20 0v13H4z" fill="#A8E6CF" />
          <path d="M24 5c-8 0-12 6-12 12 0 8 7 13 12 16 5-3 12-8 12-16 0-6-4-12-12-12z" fill="#FF8B7B" />
          <path d="M24 5c-3 0-5 6-5 12 0 8 2 13 5 16 3-3 5-8 5-16 0-6-2-12-5-12z" fill="#FFD65C" />
          <path d="M20 33h8l-1 4h-6z" fill="#C98D5A" />
        </svg>
      </div>
    ),
    size,
  );
}
