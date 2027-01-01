import { ImageResponse } from "next/og";
import { SITE } from "@/lib/content";

export const alt = `${SITE.name}, ${SITE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The social card shown when the site is shared on LinkedIn, X, Slack, etc.
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#f1edf3",
        color: "#211c29",
        padding: 72,
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 999,
            background: "#6844e8",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 34,
            fontWeight: 800,
          }}
        >
          S
        </div>
        <div style={{ fontSize: 30, color: "#706078" }}>
          saikatchowdhury.com
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 82,
            fontWeight: 600,
            letterSpacing: -4,
            lineHeight: 1,
          }}
        >
          Good websites. Smart systems.
        </div>
        <div
          style={{
            fontSize: 82,
            fontWeight: 600,
            letterSpacing: -4,
            lineHeight: 1,
            color: "#6844e8",
          }}
        >
          Happy humans.
        </div>
        <div style={{ fontSize: 30, marginTop: 24, color: "#211c29" }}>
          {`${SITE.name} / Full-stack & AI`}
        </div>
        <div style={{ fontSize: 28, marginTop: 18, color: "#706078" }}>
          Next.js · WordPress plugins · AI automation · Technical SEO
        </div>
      </div>
      <div
        style={{ display: "flex", fontSize: 24, color: "#82718f" }}
      >{`${SITE.city} (Chittagong), ${SITE.country} · Working worldwide`}</div>
    </div>,
    size,
  );
}
