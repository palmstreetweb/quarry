import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = business.name;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#121210", // Basalt Black
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          padding: "90px",
          color: "#FAF9F6", // Alabaster White
          fontFamily: "serif",
          position: "relative",
          border: "1px solid #FAF9F6",
        }}
      >
        {/* Travertine Sand Gold Top Border */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "16px",
            background: "#C5A880", // Travertine Sand Gold accent
          }}
        />

        {/* Brand Logo / Name */}
        <div
          style={{
            fontSize: 32,
            letterSpacing: "0.25em",
            display: "flex",
            alignItems: "center",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: "16px",
              height: "16px",
              backgroundColor: "#C5A880",
              border: "1px solid #FAF9F6",
              marginRight: "20px",
            }}
          />
          {business.name}
        </div>

        {/* Content Block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "960px",
            marginTop: "auto",
            marginBottom: "auto",
          }}
        >
          <div
            style={{
              fontSize: 52,
              lineHeight: 1.15,
              marginBottom: "32px",
              color: "#FAF9F6",
              textTransform: "uppercase",
              letterSpacing: "0.02em",
            }}
          >
            {business.tagline}
          </div>
          <div
            style={{
              fontSize: 20,
              color: "#9C968B", // Muted slate
              fontFamily: "sans-serif",
              letterSpacing: "0.1em",
              display: "flex",
              alignItems: "center",
              textTransform: "uppercase",
            }}
          >
            <span>{business.email}</span>
            <span style={{ margin: "0 16px" }}>•</span>
            <span>{business.address}</span>
          </div>
        </div>

        {/* Dynamic Graphic Accent (Sharp hollow square) */}
        <div
          style={{
            position: "absolute",
            bottom: "90px",
            right: "90px",
            width: "48px",
            height: "48px",
            border: "8px solid #C5A880",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
