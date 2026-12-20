import type { NextConfig } from "next";

/**
 * Базовый путь сайта:
 *  • Vercel, свой домен, локальная разработка → "" (сайт в корне);
 *    (GitHub Pages публикуется на https://baldyrgan2019.edu.kz — тоже в корне);
 *  • публикация в подпапке, например <user>.github.io/<repo> → "/<repo>"
 *    (задаётся вручную через NEXT_PUBLIC_BASE_PATH).
 */
function resolveBasePath(): string {
  const raw = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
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
