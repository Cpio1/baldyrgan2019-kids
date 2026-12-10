"use client";

import { ArrowUp, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { site } from "@/config/site";
import { sectionIds } from "@/config/translations";
import { LogoMark } from "./Logo";
import { InstagramIcon } from "./BrandIcons";
import { Mountains } from "./DecorativeElements";

export function Footer() {
  const { t, lang } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-x-clip bg-lilac-soft text-ink">
      <Mountains className="block h-14 w-full md:h-20" />
      <div className="bg-[#7fd3b1]">
        <div className="mx-auto max-w-[1280px] px-5 pb-[calc(6rem+var(--safe-bottom))] pt-6 sm:px-8 md:pb-10 xl:px-12">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex flex-col items-center gap-2 md:items-start">
              <a href="#home" className="flex items-center gap-2" aria-label={t.header.toHome}>
                <LogoMark className="h-11 w-11" />
                <span className="font-display text-lg font-bold">Балдырған 2019</span>
              </a>
              <p className="max-w-xs text-center text-sm font-semibold text-ink/80 md:text-left">{site.fullName[lang]}</p>
            </div>

            <nav aria-label="Footer">
              <ul className="flex max-w-md flex-wrap justify-center gap-x-4 gap-y-1.5 text-sm font-bold">
                {sectionIds.map((id) => (
                  <li key={id}>
                    <a href={`#${id}`} className="hover:underline">
                      {t.nav[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col items-center gap-2 text-sm font-bold md:items-end">
              {site.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-1.5 hover:underline">
                  <Phone className="h-4 w-4" aria-hidden />
                  {p.display}
                </a>
              ))}
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:underline">
                <InstagramIcon className="h-4 w-4" />
                {site.instagram.handle}
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-ink/15 pt-4 text-xs font-semibold text-ink/75 md:flex-row">
            <p>
              © {year} {site.fullName[lang]}. {t.footer.rights}
            </p>
            <p>{t.footer.credits}</p>
            <a href="#home" className="flex items-center gap-1 rounded-full bg-white/70 px-3 py-1.5 font-extrabold text-ink hover:bg-white">
              <ArrowUp className="h-4 w-4" aria-hidden />
              {t.footer.toTop}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
