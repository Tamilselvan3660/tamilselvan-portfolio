import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/config/site";

export const alt = `${SITE_CONFIG.ownerName} — ${SITE_CONFIG.roleTitle}`;
export const size = { width: 1200, height: 630 };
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
          background: "linear-gradient(135deg, #08080C 0%, #110D12 55%, #171018 100%)",
          padding: "64px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #B91C3B, #FF1744)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            &lt;/&gt;
          </div>
          <span style={{ fontSize: "22px", letterSpacing: "0.14em", color: "#FF647C" }}>
            {SITE_CONFIG.brandName}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", fontSize: "64px", fontWeight: 700, lineHeight: 1.08 }}>
            {`Hi, I'm ${SITE_CONFIG.ownerName}.`}
          </div>
          <div style={{ display: "flex", fontSize: "28px", color: "#FF647C", fontWeight: 600 }}>
            {SITE_CONFIG.roleTitle}
          </div>
          <div style={{ display: "flex", fontSize: "22px", color: "#A0A0AA", maxWidth: "900px" }}>
            {SITE_CONFIG.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "18px",
            color: "#A0A0AA",
            borderTop: "1px solid rgba(185,28,59,0.35)",
            paddingTop: "24px",
          }}
        >
          <span>VSB Engineering College · B.E. CSE (2024–2028)</span>
          <span style={{ color: "#FF1744" }}>Full Stack · AI · 3D Web</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
