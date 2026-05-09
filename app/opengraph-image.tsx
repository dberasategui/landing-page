import { ImageResponse } from "next/og";
import { getSiteContent } from "@/lib/site";

export const runtime = "edge";

export const alt = "Nimbus — premium SaaS landing";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  const site = getSiteContent();

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0a0a0a 0%, #171717 55%, #262626 100%)",
          color: "#fafafa",
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial',
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#fafafa",
              color: "#0a0a0a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            N
          </div>
          <div style={{ fontSize: 28, fontWeight: 600 }}>{site.brand.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 54, fontWeight: 650, lineHeight: 1.05, maxWidth: 900 }}>
            {site.hero.title}
          </div>
          <div style={{ fontSize: 26, color: "#d4d4d8", maxWidth: 900, lineHeight: 1.35 }}>
            {site.hero.subtitle}
          </div>
        </div>
        <div style={{ fontSize: 20, color: "#a3a3a3" }}>{site.brand.tagline}</div>
      </div>
    ),
    { ...size },
  );
}
