import type { MediaItem } from "./types";
import { detectedMedia } from "./media.generated";

/**
 * Галерея заполняется автоматически: положите фото (.jpg .png .webp) или видео (.mp4 .webm)
 * в public/images/gallery/ — список обновится при `npm run dev` / `npm run build`.
 * Порядок — по имени файла (01.jpg, 02.jpg, …).
 *
 * Подписи можно задать вручную: ключ — имя файла.
 */
const captions: Record<string, MediaItem["caption"]> = {
  // "01.jpg": { kz: "Мерекелік ертеңгілік", ru: "Праздничный утренник" },
};

export const galleryItems: MediaItem[] = detectedMedia.gallery.map((item) => ({
  ...item,
  caption: captions[item.src.split("/").pop() ?? ""] ?? item.caption,
}));

export const media = detectedMedia;
