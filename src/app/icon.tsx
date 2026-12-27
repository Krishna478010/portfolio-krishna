import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#7F2320",
          borderRadius: "7px",
          border: "1.5px solid #F5ECD9",
          color: "#FAF4E8",
          fontSize: 20,
          fontWeight: 700,
          fontFamily: "sans-serif",
          letterSpacing: "-0.04em",
        }}
      >
        K
      </div>
    ),
    { ...size }
  );
}
