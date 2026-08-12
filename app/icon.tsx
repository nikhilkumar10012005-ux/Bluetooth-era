import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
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
          background: "#0B1536",
          borderRadius: 12,
        }}
      >
        <div
          style={{
            color: "#FF4A3D",
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: -1,
          }}
        >
          BE
        </div>
      </div>
    ),
    { ...size }
  );
}
