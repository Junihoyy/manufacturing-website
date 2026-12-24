import { ImageResponse } from "next/og";

export const alt = "INDUSTRAK Precision Manufacturing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "#0b2b4e",
          color: "#ffffff",
          borderRight: "28px solid #f5812c",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, color: "#f5812c", letterSpacing: 6 }}>
          INDUSTRAK
        </div>
        <div style={{ display: "flex", fontSize: 76, marginTop: 28, maxWidth: 900, lineHeight: 1.15 }}>
          Precision Manufacturing for Industrial Excellence
        </div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 36, color: "#c9d2dc" }}>
          Machining · Custom Manufacturing · Assembly · Inspection
        </div>
      </div>
    ),
    size,
  );
}
