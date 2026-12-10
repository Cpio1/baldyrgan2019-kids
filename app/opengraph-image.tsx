import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Балдырған 2019 — бөбекжай балабақшасы";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const dir = join(process.cwd(), "lib", "fonts");
  const fonts = await Promise.all(
    ["latin", "cyrillic", "cyrillic-ext"].map(async (subset) => ({
      name: "Nunito",
      data: await readFile(join(dir, `nunito-${subset}-800-normal.woff`)),
      weight: 800 as const,
      style: "normal" as const,
    })),
  );
  const chip = (text: string, bg: string) => (
    <div style={{ display: "flex", background: bg, borderRadius: 999, padding: "12px 26px", fontSize: 30, color: "#243B53" }}>{text}</div>
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 80px",
          background: "linear-gradient(180deg, #DFF3FB 0%, #FFFDF5 100%)",
          fontFamily: "Nunito",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: 90, top: 70, width: 150, height: 150, borderRadius: 999, background: "#FFD65C", display: "flex" }} />
        <div style={{ position: "absolute", right: 300, top: 150, width: 90, height: 110, borderRadius: "50% 50% 48% 48%", background: "#FF8B7B", display: "flex" }} />
        <div style={{ position: "absolute", right: 200, top: 260, width: 70, height: 86, borderRadius: "50% 50% 48% 48%", background: "#BBA4F5", display: "flex" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 110, background: "#A8E6CF", display: "flex" }} />
        <div style={{ display: "flex", fontSize: 96, color: "#243B53" }}>
          Балдырған <span style={{ color: "#d9503e", marginLeft: 24 }}>2019</span>
        </div>
        <div style={{ display: "flex", fontSize: 38, color: "#2f8fbf", marginTop: 12, maxWidth: 820 }}>
          Әр бала — үлкен саяхаттың кішкентай қаһарманы!
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 36 }}>
          {chip("5 топ", "#FFE4DF")}
          {chip("1,5–5 жас", "#DFF3FB")}
          {chip("4 мезгіл тамақ", "#FFF4CC")}
          {chip("Логопед", "#EFE9FE")}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
