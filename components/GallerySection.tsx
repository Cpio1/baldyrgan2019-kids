"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { galleryItems } from "@/config/gallery";
import type { MediaItem } from "@/config/types";
import { useMediaQuery } from "@/lib/hooks";
import { SectionHeading } from "./SectionHeading";
import { Balloon, Cloud, PaperPlane, Sparkle, Star, Wave } from "./DecorativeElements";

const PAGE_SIZE = 6;
const frameShapes = [
  "rounded-[28px_44px_28px_44px]",
  "rounded-[44px_28px_44px_28px]",
  "rounded-[36px]",
  "rounded-[44px_28px_44px_28px]",
  "rounded-[28px_44px_28px_44px]",
  "rounded-[36px]",
];
const frameColors = ["#FFD65C", "#87CEEB", "#FF8B7B", "#A8E6CF", "#BBA4F5", "#FFD65C"];

function Thumb({ item, index, label, onOpen }: { item: MediaItem; index: number; label: string; onOpen: () => void }) {
  const { lang, t } = useLang();
  const alt = item.caption?.[lang] ?? `${label} ${index + 1}`;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${t.gallery.open}: ${alt}`}
      className={`group relative block aspect-[4/3] w-full overflow-hidden border-[5px] border-white bg-sky-soft shadow-[0_14px_30px_-18px_rgba(36,59,83,.55)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-1deg] ${frameShapes[index % frameShapes.length]}`}
      style={{ outline: `3px solid ${frameColors[index % frameColors.length]}`, outlineOffset: "-1px" }}
    >
      {item.type === "video" ? (
        <video src={asset(item.src)} poster={item.poster ? asset(item.poster) : undefined} muted playsInline preload="metadata" className="h-full w-full object-cover" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(item.src)} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      )}
      <span className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors group-hover:bg-ink/15">
        {item.type === "video" ? (
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-coral-deep shadow-lg">
            <Play className="ml-0.5 h-6 w-6 fill-current" />
          </span>
        ) : (
          <Expand className="h-8 w-8 text-white opacity-0 drop-shadow transition-opacity group-hover:opacity-100" />
        )}
      </span>
    </button>
  );
}

function Lightbox({ items, index, onClose, onIndex }: { items: MediaItem[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const { t, lang } = useLang();
  const [dir, setDir] = useState(0);
  const item = items[index];

  const go = useCallback(
    (delta: number) => {
      setDir(delta);
      onIndex((index + delta + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  const label = item.type === "video" ? t.gallery.video : t.gallery.photo;
  const alt = item.caption?.[lang] ?? `${label} ${index + 1}`;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-[70] flex flex-col bg-[#14263a]/95 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] text-white">
        <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-extrabold">
          {index + 1} {t.gallery.of} {items.length}
        </span>
        <button type="button" onClick={onClose} aria-label={t.gallery.close} className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25" autoFocus>
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2 py-3 sm:px-20" onClick={onClose}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={item.src}
            custom={dir}
            variants={{
              enter: (d: number) => ({ x: d >= 0 ? 120 : -120, opacity: 0, scale: 0.96 }),
              center: { x: 0, opacity: 1, scale: 1 },
              exit: (d: number) => ({ x: d >= 0 ? -120 : 120, opacity: 0, scale: 0.96 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            drag={items.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={onDragEnd}
            className="flex max-h-full max-w-full items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {item.type === "video" ? (
              <video src={asset(item.src)} poster={item.poster ? asset(item.poster) : undefined} controls playsInline autoPlay className="max-h-[calc(100svh-150px)] max-w-full rounded-2xl bg-black" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(item.src)} alt={alt} draggable={false} className="max-h-[calc(100svh-150px)] max-w-full select-none rounded-2xl object-contain shadow-2xl" />
            )}
          </motion.div>
        </AnimatePresence>

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label={t.gallery.prev}
              className="absolute left-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg transition-transform hover:scale-110 sm:flex"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label={t.gallery.next}
              className="absolute right-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg transition-transform hover:scale-110 sm:flex"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </>
        )}
      </div>

      {/* Нижняя панель (удобно одной рукой) */}
      <div className="flex items-center justify-center gap-4 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-white">
        {items.length > 1 && (
          <button type="button" onClick={() => go(-1)} aria-label={t.gallery.prev} className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 sm:hidden">
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}
        {item.caption?.[lang] && <p className="text-center text-sm font-bold">{item.caption[lang]}</p>}
        {items.length > 1 && (
          <button type="button" onClick={() => go(1)} aria-label={t.gallery.next} className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 sm:hidden">
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>
    </motion.div>
  );
}

function EmptyGallery() {
  const { t } = useLang();
  return (
    <div className="relative mx-auto mt-8 max-w-3xl">
      <div className="grid grid-cols-3 gap-3 sm:gap-5" aria-hidden>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`flex aspect-[4/3] items-center justify-center border-[5px] border-white shadow-md ${frameShapes[i]} ${i === 1 ? "-translate-y-3" : ""}`}
            style={{ backgroundColor: `${frameColors[i]}55` }}
          >
            <Camera className="h-8 w-8 text-ink/30 sm:h-10 sm:w-10" />
          </div>
        ))}
      </div>
      <div className="mx-auto mt-6 max-w-md rounded-[28px] bg-white px-5 py-4 text-center shadow-md ring-1 ring-ink/5">
        <p className="font-display text-lg font-bold text-ink">{t.gallery.emptyTitle}</p>
        <p className="mt-1 text-sm font-semibold text-ink-soft">{t.gallery.emptyText}</p>
      </div>
    </div>
  );
}

export function GallerySection() {
  const { t } = useLang();
  const items = galleryItems;
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const pages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const [open, setOpen] = useState<number | null>(null);

  const pageItems = useMemo(() => items.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE), [items, page]);
  const turn = (delta: number) => {
    setDir(delta);
    setPage((p) => (p + delta + pages) % pages);
  };
  const label = t.gallery.photo;

  return (
    <section id="gallery" className="relative isolate overflow-x-clip bg-milk">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-16 top-[20%] h-64 w-64 rounded-[60%_40%_50%_50%] bg-coral-soft" />
        <div className="absolute -right-16 bottom-[10%] h-56 w-56 rounded-[40%_60%_45%_55%] bg-sky-soft" />
        <Balloon className="absolute right-[5%] top-[8%] w-10 animate-float md:w-14" color="#BBA4F5" />
        <Balloon className="absolute right-[9%] top-[12%] hidden w-9 animate-float md:block" color="#FFD65C" style={{ animationDelay: "-3s" }} />
        <PaperPlane className="absolute left-[8%] top-[10%] w-10 animate-bob" />
        <Cloud className="absolute bottom-[6%] left-[30%] hidden w-28 md:block" color="#DFF3FB" variant={0} />
        <Star className="absolute left-[4%] bottom-[30%] w-6 animate-twinkle" />
        <Sparkle className="absolute right-[30%] top-[6%] w-4 animate-twinkle" color="#FF8B7B" />
      </div>

      <div className="screen mx-auto flex max-w-[1280px] flex-col justify-center px-4 py-12 sm:px-8 lg:py-8 xl:px-12">
        <SectionHeading eyebrow={t.stop(5)} title={t.gallery.title} text={t.gallery.text} flagColor="#FF8B7B" />

        {items.length === 0 ? (
          <EmptyGallery />
        ) : isDesktop ? (
          /* Десктоп: страницы по 6 фото */
          <div className="relative mx-auto mt-6 w-full max-w-[min(100%,calc((100svh-var(--header-h)-230px)*2))] lg:mt-8">
            <div className="relative">
              <AnimatePresence initial={false} custom={dir} mode="wait">
                <motion.ul
                  key={page}
                  custom={dir}
                  variants={{
                    enter: (d: number) => ({ opacity: 0, x: d * 60 }),
                    center: { opacity: 1, x: 0 },
                    exit: (d: number) => ({ opacity: 0, x: d * -60 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-3 gap-4 xl:gap-5"
                >
                  {pageItems.map((item, i) => (
                    <li key={item.src}>
                      <Thumb item={item} index={page * PAGE_SIZE + i} label={label} onOpen={() => setOpen(page * PAGE_SIZE + i)} />
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>

            {pages > 1 && (
              <div className="mt-5 flex items-center justify-center gap-4">
                <button type="button" onClick={() => turn(-1)} aria-label={t.gallery.prev} className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink shadow-md ring-1 ring-ink/5 transition-transform hover:-translate-x-0.5 hover:bg-sun">
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <div className="flex items-center gap-2">
                  {Array.from({ length: pages }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setDir(i > page ? 1 : -1);
                        setPage(i);
                      }}
                      aria-label={`${t.gallery.page} ${i + 1}`}
                      aria-current={i === page ? "true" : undefined}
                      className={`h-3 rounded-full transition-all ${i === page ? "w-8 bg-coral-deep" : "w-3 bg-ink/20 hover:bg-ink/40"}`}
                    />
                  ))}
                </div>
                <button type="button" onClick={() => turn(1)} aria-label={t.gallery.next} className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink shadow-md ring-1 ring-ink/5 transition-transform hover:translate-x-0.5 hover:bg-sun">
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Мобильные: свайп-карусель */
          <div className="mt-6">
            <ul className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-4 pb-4">
              {items.map((item, i) => (
                <li key={item.src} className="w-[78%] shrink-0 snap-center">
                  <Thumb item={item} index={i} label={label} onOpen={() => setOpen(i)} />
                </li>
              ))}
            </ul>
            {items.length > 1 && <p className="text-center text-xs font-bold text-ink-soft">← {t.gallery.swipe} →</p>}
          </div>
        )}
      </div>

      <AnimatePresence>{open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}</AnimatePresence>

      <Wave className="block h-10 w-full md:h-16" color="#E3F8EF" variant={2} />
    </section>
  );
}
