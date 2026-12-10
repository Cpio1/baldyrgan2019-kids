import type { NextConfig } from "next";

/**
 * Базовый путь сайта:
 *  • Vercel, свой домен, локальная разработка → "" (сайт в корне);
 *  • GitHub Pages по адресу <user>.github.io/<repo> → "/<repo>"
 *    (передаётся автоматически из workflow через PAGES_BASE_PATH или вручную через NEXT_PUBLIC_BASE_PATH).
 */
function resolveBasePath(): string {
  const raw = process.env.NEXT_PUBLIC_BASE_PATH ?? process.env.PAGES_BASE_PATH ?? "";
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

const basePath = resolveBasePath();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export", // полностью статический сайт → папка out/
  trailingSlash: true,
  ...(basePath && { basePath }),
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
