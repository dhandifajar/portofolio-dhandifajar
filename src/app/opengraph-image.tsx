import { ImageResponse } from "next/og";

export const alt = "Dhandi Fajar — Fullstack Software Engineer";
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
          justifyContent: "space-between",
          backgroundColor: "#FAF8F5",
          padding: "72px",
          border: "14px solid #A82414",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#78716C",
            letterSpacing: "0.08em",
          }}
        >
          <span>[ FULLSTACK SOFTWARE ENGINEER ]</span>
          <span>[ 2026 ]</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              display: "flex",
              fontSize: 88,
              fontWeight: 800,
              color: "#161413",
              letterSpacing: "-0.04em",
              lineHeight: 1.0,
            }}
          >
            Dhandi&nbsp;
            <span style={{ color: "#A82414", fontStyle: "italic", fontWeight: 400 }}>
              Fajar.
            </span>
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#57534E",
              maxWidth: 880,
              lineHeight: 1.4,
            }}
          >
            Engineering fast, maintainable web applications — from resilient backend APIs to refined user interfaces.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#161413",
          }}
        >
          <span>TypeScript &middot; Next.js &middot; Node.js &middot; PostgreSQL</span>
          <span style={{ color: "#A82414", fontWeight: 700 }}>Indonesia &middot; Remote Ready</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
