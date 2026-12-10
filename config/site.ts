import type { Localized } from "./types";

/** Контактные данные детского сада — единственный источник для всего сайта. */
export const site = {
  shortName: "Балдырған 2019",
  fullName: {
    kz: "ЖШС «Балдырған 2019» бөбекжай балабақшасы",
    ru: "ТОО «Балдырған 2019» ясли-сад",
  } satisfies Localized,
  address: {
    kz: "Алматы облысы, Еңбекшіқазақ ауданы, Балтабай ауылы, Терешкова 1В",
    ru: "Алматинская область, Енбекшиказахский район, село Балтабай, Терешкова 1В",
  } satisfies Localized,
  /** Строка поиска для карты и 2GIS (координаты не задаются вручную). */
  mapQuery: "Казахстан, Алматинская область, Енбекшиказахский район, Балтабай, Терешкова 1В",
  hours: "07:30–18:00",
  phones: [
    { display: "+7 707 292 89 49", tel: "+77072928949", whatsapp: "https://wa.me/77072928949" },
    { display: "+7 707 325 75 97", tel: "+77073257597", whatsapp: "https://wa.me/77073257597" },
  ],
  instagram: {
    handle: "@baldyrgan_2019",
    url: "https://www.instagram.com/baldyrgan_2019/",
  },
  groupsCount: 5,
  ages: "1,5–5",
} as const;

export const mapEmbedUrl = (lang: "kz" | "ru") =>
  `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=15&hl=${lang === "kz" ? "kk" : "ru"}&output=embed`;

export const twoGisUrl = `https://2gis.kz/search/${encodeURIComponent(site.mapQuery)}`;
