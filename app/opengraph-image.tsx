import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = "Nasvel — Malzeme testi, hasar analizi ve mühendislik danışmanlığı";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/images/logo-white.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#16191d",
          padding: "72px 80px",
          color: "#f6f3ee",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={320} height={100} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ width: 96, height: 6, background: "#e8731c", marginBottom: 32 }} />
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.1, maxWidth: 900 }}>
            Malzemeyi ölçüyoruz. Sonucun ne anlama geldiğini de yazıyoruz.
          </div>
          <div style={{ marginTop: 28, fontSize: 26, color: "#a9b4b6", letterSpacing: 2 }}>
            {`${site.slogan.toUpperCase()} · NASVEL.COM`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
