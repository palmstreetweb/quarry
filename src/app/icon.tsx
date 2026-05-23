import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  const initial = business.name.charAt(0) || "Q";

  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 20,
          background: "#121210", // Basalt Black
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#C5A880", // Travertine Sand Gold
          fontWeight: "normal",
          fontFamily: "serif",
          border: "1px solid #C5A880",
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
