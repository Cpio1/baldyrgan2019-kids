"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useActiveSection } from "@/lib/hooks";
import { sectionIds, type SectionId } from "@/config/translations";
import { site } from "@/config/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { LogoMark } from "./Logo";
import { InstagramIcon } from "./BrandIcons";
import { Cloud, Star } from "./DecorativeElements";

const navColors: Record<SectionId, string> = {
  home: "#87CEEB",
  about: "#A8E6CF",
  groups: "#87CEEB",
  food: "#FFD65C",
  speech: "#BBA4F5",
  gallery: "#FF8B7B",
  documents: "#A8E6CF",
  contacts: "#FFD65C",
};

export function Header() {
  const { t } = useLang();
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2 pt-2 sm:px-3">
      <div
        className={`relative mx-auto flex h-[calc(var(--header-h)-8px)] max-w-[1440px] items-center justify-between gap-3 rounded-[22px] bg-milk/95 px-3 ring-1 ring-ink/5 backdrop-blur-md transition-shadow sm:px-4 ${
          scrolled || open ? "shadow-[0_8px_28px_-12px_rgba(36,59,83,0.28)]" : "shadow-[0_4px_18px_-12px_rgba(36,59,83,0.2)]"
        }`}
      >
        {/* Логотип */}
        <a href="#home" onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-2 rounded-2xl" aria-label={t.header.toHome}>
          <LogoMark className="h-10 w-10 xl:h-11 xl:w-11" />
          <span className="font-display text-[1.05rem] font-bold leading-none text-ink sm:text-lg">
            Балдырған <span className="text-coral-deep">2019</span>
          </span>
        </a>

        {/* Навигация (десктоп) */}
        <nav className="hidden xl:block" aria-label="Main">
          <ul className="flex items-center gap-0.5">
            {sectionIds.map((id) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-full px-2.5 py-2 text-[0.9rem] font-bold transition-colors 2xl:px-3.5 ${
                      isActive ? "text-ink" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full"
                        style={{ backgroundColor: navColors[id] }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {t.nav[id]}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Правая часть */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.header.instagram}
            className="hidden h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5] text-white shadow-sm transition-transform hover:scale-110 sm:flex"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <a
            href="#contacts"
            className="hidden items-center gap-2 rounded-full bg-coral-deep px-4 py-2.5 text-sm font-extrabold text-white shadow-[0_6px_0_-1px_#b23d2e] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none md:flex"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {t.header.contact}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.header.closeMenu : t.header.menu}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sun text-ink shadow-[0_4px_0_-1px_#e0b53a] transition-transform active:translate-y-0.5 xl:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 -z-10 bg-ink/25 backdrop-blur-[2px] xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              id="mobile-menu"
              key="panel"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="relative mx-auto mt-2 max-h-[calc(100svh-var(--header-h)-16px)] max-w-lg overflow-y-auto overscroll-contain rounded-[28px] bg-milk p-4 pb-[calc(1rem+var(--safe-bottom))] shadow-2xl ring-1 ring-ink/5 xl:hidden"
            >
              <Cloud className="pointer-events-none absolute -right-4 top-2 w-24 opacity-70" variant={1} color="#DFF3FB" />
              <Star className="pointer-events-none absolute left-3 top-3 w-5 animate-twinkle" />
              <nav aria-label="Mobile">
                <ul className="relative grid grid-cols-2 gap-2 pt-4">
                  {sectionIds.map((id, i) => {
                    const isActive = active === id;
                    return (
                      <motion.li key={id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * i }}>
                        <a
                          href={`#${id}`}
                          onClick={() => setOpen(false)}
                          aria-current={isActive ? "true" : undefined}
                          className="flex min-h-12 items-center gap-2 rounded-2xl px-3 py-2.5 text-[0.95rem] font-extrabold text-ink ring-1 ring-ink/5 transition-transform active:scale-95"
                          style={{ backgroundColor: isActive ? navColors[id] : `${navColors[id]}33` }}
                        >
                          <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: navColors[id] }} />
                          {t.nav[id]}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>
              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-sky-soft/70 p-2">
                <LanguageSwitcher size="lg" />
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.header.instagram}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5] text-white"
                >
                  <InstagramIcon className="h-6 w-6" />
                </a>
              </div>
              <a
                href={`tel:${site.phones[0].tel}`}
                className="mt-3 flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-coral-deep px-4 py-3.5 text-base font-extrabold text-white shadow-[0_5px_0_-1px_#b23d2e] active:translate-y-0.5"
              >
                <Phone className="h-5 w-5" aria-hidden />
                {t.header.call} · {site.phones[0].display}
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
