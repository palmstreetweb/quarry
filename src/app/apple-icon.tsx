import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  const initial = business.name.charAt(0) || "Q";

  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 100,
          background: "#121210", // Basalt Black
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#C5A880", // Travertine Sand Gold
          fontWeight: "normal",
          fontFamily: "serif",
          border: "4px solid #C5A880",
        }}
      >
        {initial}
      </div>
    ),
    {
      ...size,
    }
  );
}
