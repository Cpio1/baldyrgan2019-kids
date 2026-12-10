/**
 * Сканирует папку public и создаёт config/media.generated.ts:
 *  • главное фото (main-page / main-page2) — public/ или public/images/hero/;
 *  • фото для раздела «О нас» (about.*) — public/ или public/images/hero/;
 *  • логотип (logo.*) — public/images/logo/ или public/;
 *  • все фото и видео галереи — public/images/gallery/.
 * Запускается автоматически перед `npm run dev` и `npm run build`.
 */
import { readdirSync, existsSync, writeFileSync } from "node:fs";
import { join, extname, basename } from "node:path";

const root = process.cwd();
const pub = join(root, "public");
const IMG = [".jpg", ".jpeg", ".png", ".webp", ".avif"];
const VID = [".mp4", ".webm", ".mov"];

const list = (dir) => (existsSync(join(pub, dir)) ? readdirSync(join(pub, dir)) : []);

function find(names, dirs, exts = IMG) {
  for (const dir of dirs) {
    for (const file of list(dir)) {
      const ext = extname(file).toLowerCase();
      if (exts.includes(ext) && names.includes(basename(file, extname(file)).toLowerCase())) {
        return "/" + [dir, file].filter(Boolean).join("/");
      }
    }
  }
  return null;
}

const heroDirs = ["images/hero", ""];
const mainPhoto = find(["main-page", "main-page1"], heroDirs);
const mainPhoto2 = find(["main-page2", "main-page-2"], heroDirs);
const aboutPhoto = find(["about"], heroDirs);
const logo = find(["logo"], ["images/logo", ""], [...IMG, ".svg"]);

const collator = new Intl.Collator("en", { numeric: true });
const gallery = list("images/gallery")
  .filter((f) => !f.startsWith("."))
  .filter((f) => [...IMG, ...VID].includes(extname(f).toLowerCase()))
  .sort(collator.compare)
  .map((f) => ({
    src: `/images/gallery/${f}`,
    type: VID.includes(extname(f).toLowerCase()) ? "video" : "image",
  }));

const out = `// Файл создан автоматически скриптом scripts/detect-media.mjs — не редактируйте вручную.
import type { MediaItem } from "./types";

export const detectedMedia = {
  mainPhoto: ${JSON.stringify(mainPhoto)} as string | null,
  mainPhoto2: ${JSON.stringify(mainPhoto2)} as string | null,
  aboutPhoto: ${JSON.stringify(aboutPhoto)} as string | null,
  logo: ${JSON.stringify(logo)} as string | null,
  gallery: ${JSON.stringify(gallery, null, 2)} as MediaItem[],
};
`;
writeFileSync(join(root, "config", "media.generated.ts"), out);
console.log(`[media] main: ${mainPhoto ?? "—"}, main2: ${mainPhoto2 ?? "—"}, about: ${aboutPhoto ?? "—"}, logo: ${logo ?? "—"}, gallery: ${gallery.length}`);
