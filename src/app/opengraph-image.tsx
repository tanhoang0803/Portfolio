import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Tan Hoang, junior full-stack engineer";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#1a3aa8",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, letterSpacing: -3, lineHeight: 1.1 }}>
            Tan Hoang
          </div>
          <div style={{ display: "flex", fontSize: 42, marginTop: 16 }}>
            Junior full-stack engineer who thinks in systems
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(255,255,255,0.6)",
            paddingTop: 28,
            fontSize: 28,
          }}
        >
          <span>React, Node.js, .NET, PostgreSQL, Docker</span>
          <span>tanqhoang-portfolio.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
