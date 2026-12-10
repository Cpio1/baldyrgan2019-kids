export type Lang = "kz" | "ru";
export type Localized<T = string> = Record<Lang, T>;

export type MediaItem = {
  src: string;
  type: "image" | "video";
  /** Необязательная подпись; если не задана, используется стандартная. */
  caption?: Localized;
  /** Обложка для видео (необязательно). */
  poster?: string;
};
