import { ImageResponse } from "next/og";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(isLocale(locale) ? locale : "fr");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #003D2E 0%, #003D2E 55%, #5A002C 100%)",
          color: "#F8F8F8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            opacity: 0.7,
            marginBottom: 24,
          }}
        >
          Darja Immersion
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.15, maxWidth: 980 }}>
          {dict.hero.title1}
          {dict.hero.titleHighlight}
          {dict.hero.title2}
        </div>
        <div style={{ fontSize: 28, marginTop: 32, opacity: 0.85, maxWidth: 860 }}>
          {dict.hero.subtitle}
        </div>
      </div>
    ),
    { ...size }
  );
}
