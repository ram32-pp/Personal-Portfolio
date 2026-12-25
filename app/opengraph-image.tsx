import { ImageResponse } from "next/og";
import { SITE_PROFILE } from "@/data/profile";

export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#F5F4F0",
          color: "#121417",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid #D6D3CB",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#575E66",
            borderBottom: "1px solid #D6D3CB",
            paddingBottom: 24,
          }}
        >
          <span>{SITE_PROFILE.publicName}</span>
          <span>{SITE_PROFILE.coordinates}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 500,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            I turn satellite data and messy documents into working software.
          </div>
          <div
            style={{
              fontSize: 25,
              color: "#3B4249",
              maxWidth: "820px",
            }}
          >
            AI engineer and Space Science student in Karachi.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 16,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#0F766E",
            borderTop: "1px solid #D6D3CB",
            paddingTop: 22,
          }}
        >
          <span>AI Engineer</span>
          <span>Karachi, Pakistan</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
