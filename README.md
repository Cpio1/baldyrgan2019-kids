# «Балдырған 2019» — лендинг ясли-сада

Next.js 16 (статический экспорт) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide React.
Двуязычный (қазақша — основной, русский), всегда светлая тема.

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # статический сайт → папка out/
npm run typecheck
```

Перед `dev`/`build` запускается `scripts/detect-media.mjs`: он находит фото в `public` и создаёт `config/media.generated.ts`.

## Что где менять

| Что | Файл |
| --- | --- |
| Контакты, адрес, телефоны, WhatsApp, Instagram, часы работы | `config/site.ts` |
| Все тексты на двух языках | `config/translations.ts` |
| Группы (названия, цвета) | `config/groups.ts` |
| Подписи к фото галереи | `config/gallery.ts` |
| Ссылка на документы (Google Drive / Облако Mail.ru) | `config/documents.ts` |

## Фотографии

- `public/images/hero/main-page.jpg`, `main-page2.jpg` — главная; `about.jpg` — «О нас» (можно и в корень `public/`).
- `public/images/gallery/` — фото и видео галереи (сортировка по имени).
- `public/images/logo/logo.png` — логотип.

Пока фото нет, на главной показывается векторная иллюстрация, а в галерее — аккуратная заглушка «Фотографии скоро появятся».

## Карта

Точные координаты не известны, поэтому карта (Google Maps) и кнопка 2GIS ищут по адресу (`mapQuery` в `config/site.ts`).
Когда будет подтверждённая точка — замените `mapEmbedUrl`/`twoGisUrl` на ссылку с точной меткой.

## Публикация

- **Vercel** — импортируйте репозиторий, настройки по умолчанию (Next.js сам соберёт `output: "export"`).
- **GitHub Pages** — workflow `.github/workflows/deploy.yml` (Settings → Pages → Source: GitHub Actions). Сайт публикуется в корне домена `baldyrgan2019.edu.kz` (`public/CNAME`), без префикса репозитория.
- Для корректных Open Graph ссылок задайте `NEXT_PUBLIC_SITE_URL` (по умолчанию `https://baldyrgan2019.edu.kz`).

## Лицензии

Иллюстрации еды — Microsoft Fluent Emoji (MIT), см. `public/images/food/`. Шрифт Nunito — SIL OFL.
Все остальные декорации нарисованы на SVG/CSS.
