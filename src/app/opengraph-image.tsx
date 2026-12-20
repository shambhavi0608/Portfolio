import { ImageResponse } from "next/og";
import { PORTFOLIO } from "@/data/portfolio";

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
          padding: "72px",
          background:
            "radial-gradient(circle at 82% 28%, #3a2a4d 0%, #241d34 45%, #171522 92%)",
          color: "#E8DCEB",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "20px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#C98BAF",
          }}
        >
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              background: "#C98BAF",
              display: "flex",
            }}
          />
          {PORTFOLIO.profile.name} · Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 600,
              lineHeight: 1.08,
              color: "#FFF8FA",
              maxWidth: "960px",
            }}
          >
            {PORTFOLIO.profile.heroHeadline}
          </div>
          <div style={{ fontSize: "26px", color: "#B9A4E8" }}>
            {PORTFOLIO.profile.title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(232,220,235,0.2)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#c8bdd4",
          }}
        >
          <span>{PORTFOLIO.profile.location}</span>
          <span>SRM IST · B.Tech CSE · CGPA 9.69/10</span>
        </div>
      </div>
    ),
    size
  );
}
