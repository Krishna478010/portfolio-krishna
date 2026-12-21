import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Anak Agung Gede Bagus Krishna Maha Putra — Archival Portfolio Box";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          backgroundColor: "#FAF8F5",
          padding: "56px 72px 0",
          fontFamily: "sans-serif",
        }}
      >
        {/* Staggered Folder Tabs */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: "12px",
            padding: "0 24px",
          }}
        >
          <div
            style={{
              flex: 1,
              height: 62,
              backgroundColor: "#FFFFFF",
              border: "2px solid #111111",
              borderTop: "5px solid #C8102E",
              borderBottom: "none",
              borderRadius: "10px 10px 0 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              fontWeight: 700,
              color: "#111111",
              letterSpacing: "0.08em",
            }}
          >
            01 · ABOUT
          </div>
          <div
            style={{
              flex: 1,
              height: 54,
              backgroundColor: "#C9A27E",
              borderRadius: "10px 10px 0 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              fontWeight: 700,
              color: "#111111",
              letterSpacing: "0.08em",
            }}
          >
            02 · EXPERIENCE
          </div>
          <div
            style={{
              flex: 1,
              height: 74,
              backgroundColor: "#C8102E",
              borderRadius: "10px 10px 0 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "0.08em",
            }}
          >
            03 · PROJECTS
          </div>
          <div
            style={{
              flex: 1,
              height: 54,
              backgroundColor: "#E5DCD0",
              borderRadius: "10px 10px 0 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              fontWeight: 700,
              color: "#111111",
              letterSpacing: "0.08em",
            }}
          >
            04 · SKILLS
          </div>
          <div
            style={{
              flex: 1,
              height: 62,
              backgroundColor: "#111111",
              borderRadius: "10px 10px 0 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "0.08em",
            }}
          >
            05 · CONTACT
          </div>
        </div>

        {/* Obsidian Portfolio Box */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#111111",
            color: "#FFFFFF",
            padding: "48px 56px 52px",
            height: 410,
            borderRadius: "12px 12px 0 0",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              borderBottom: "1px solid rgba(255,255,255,0.18)",
              paddingBottom: 24,
            }}
          >
            <div
              style={{
                fontSize: 82,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 0.92,
              }}
            >
              PORTFOLIO
            </div>
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: "9999px",
                border: "2px solid #C8102E",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                fontSize: 11,
                fontWeight: 700,
                color: "#C8102E",
                letterSpacing: "0.08em",
                padding: 8,
              }}
            >
              ARCHIVE 2026
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontSize: 34, fontWeight: 700, color: "#FFFFFF" }}>
              Anak Agung Gede Bagus Krishna Maha Putra
            </div>
            <div style={{ fontSize: 21, color: "#C9A27E" }}>
              Data Analytics · Workflow &amp; AI Automation · Credit Risk Systems
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 17,
              color: "#8C8C8C",
            }}
          >
            <div>PT Superbank Indonesia · President University (2023–2026)</div>
            <div style={{ color: "#FFFFFF" }}>github.com/Krishna478010</div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
