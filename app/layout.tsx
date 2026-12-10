import type { Metadata, Viewport } from "next";
import "@fontsource-variable/nunito";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://baldyrgan2019.vercel.app";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const title = "Балдырған 2019 — бөбекжай балабақшасы | ясли-сад";
const description =
  "ЖШС «Балдырған 2019» бөбекжай балабақшасы — Балтабай ауылы, Терешкова 1В. 1,5–5 жас, 5 топ, 4 мезгіл тамақ, логопед, қазақ және орыс тілдері. ТОО «Балдырған 2019» ясли-сад: дети от 1,5 до 5 лет, 5 групп, четырёхразовое питание, логопед.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl + basePath + "/"),
  title,
  description,
  keywords: ["Балдырған 2019", "балабақша", "бөбекжай", "ясли-сад", "детский сад", "Балтабай", "Еңбекшіқазақ", "логопед"],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    siteName: "Балдырған 2019",
    title,
    description,
    url: "./",
  },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: true },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFDF5",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="kk" style={{ colorScheme: "light" }} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light only" />
        <meta name="supported-color-schemes" content="light" />
      </head>
      <body>{children}</body>
    </html>
  );
}
