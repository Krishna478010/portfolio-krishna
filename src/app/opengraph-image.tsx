import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Anak Agung Gede Bagus Krishna Maha Putra — Data Analytics & Workflow Automation";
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
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          padding: "64px 72px",
          color: "#F4F4F2",
          border: "1px solid #23252C",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #23252C",
            paddingBottom: "24px",
          }}
        >
          <div style={{ fontSize: 20, color: "#989BA4" }}>
            Data Analytics · Workflow &amp; AI Automation · Credit Risk Systems
          </div>
          <div style={{ fontSize: 18, color: "#989BA4" }}>
            President University (2023 – 2026)
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: 56,
              lineHeight: 1.08,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            Anak Agung Gede Bagus Krishna Maha Putra
          </div>
          <div style={{ fontSize: 24, lineHeight: 1.45, color: "#989BA4" }}>
            PT Superbank Indonesia · Toyota TMMIN · Inko Ubud · Kalbio · HM
            Sampoerna &amp; ASSA
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #23252C",
            paddingTop: "20px",
            fontSize: 18,
            color: "#989BA4",
          }}
        >
          <div>
            Python · SQL · n8n · JavaScript · Tableau · Power BI · Next.js
          </div>
          <div style={{ color: "#FFFFFF" }}>github.com/Krishna478010</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
