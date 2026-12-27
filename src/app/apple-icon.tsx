import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#7F2320",
          borderRadius: "36px",
          border: "8px solid #F5ECD9",
          color: "#FAF4E8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 108,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
        >
          K
        </div>
      </div>
    ),
    { ...size }
  );
}
