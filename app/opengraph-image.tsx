import { ImageResponse } from "next/og";

export const alt = "RawConvert — free online RAW and image converter";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#FAFAFA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 40 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 24,
              background: "#2563EB",
              color: "white",
              fontSize: 48,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            RC
          </div>
          <div style={{ fontSize: 56, fontWeight: 700, color: "#111827", display: "flex" }}>
            Raw<span style={{ color: "#2563EB" }}>Convert</span>
          </div>
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, color: "#111827", lineHeight: 1.15, marginBottom: 24 }}>
          Free online RAW &amp; image converter
        </div>
        <div style={{ fontSize: 34, color: "#6B7280" }}>
          NEF · CR2 · ARW · HEIC · AVIF · WebP · TIFF — no signup, no watermarks
        </div>
      </div>
    ),
    size
  );
}
