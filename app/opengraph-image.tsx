import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "#0B1536",
          backgroundImage:
            "radial-gradient(ellipse at center bottom, rgba(255,50,30,0.45) 0%, transparent 65%)",
        }}
      >
        <div
          style={{
            fontSize: 130,
            fontWeight: 700,
            color: "#F2F0E6",
            letterSpacing: 4,
            lineHeight: 0.9,
            textAlign: "center",
          }}
        >
          BLUETOOTH ERA
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 32,
            color: "#FFFFFF",
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          The Soundtrack of Our Youth
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 24,
            color: "#FF4A3D",
            fontWeight: 600,
          }}
        >
          EST. 2011
        </div>
      </div>
    ),
    { ...size }
  );
}
