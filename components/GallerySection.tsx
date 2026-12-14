"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { galleryItems } from "@/config/gallery";
import type { MediaItem } from "@/config/types";
import { SectionHeading } from "./SectionHeading";
import { Balloon, Cloud, PaperPlane, Sparkle, Star, Wave } from "./DecorativeElements";

const frameShapes = [
  "rounded-[28px_44px_28px_44px]",
  "rounded-[44px_28px_44px_28px]",
  "rounded-[36px]",
  "rounded-[44px_28px_44px_28px]",
  "rounded-[28px_44px_28px_44px]",
  "rounded-[36px]",
];
const frameColors = ["#FFD65C", "#87CEEB", "#FF8B7B", "#A8E6CF", "#BBA4F5", "#FFD65C"];

/**
 * Карточка галереи. Высота рамки привязана к высоте экрана (галерея целиком помещается под шапкой),
 * а фото вписывается целиком (object-contain) — пропорции сохраняются, лица не обрезаются.
 * Пустые поля заполняет размытая копия того же снимка.
 */
function Thumb({ item, index, label, onOpen }: { item: MediaItem; index: number; label: string; onOpen: () => void }) {
  const { lang, t } = useLang();
  const alt = item.caption?.[lang] ?? `${label} ${index + 1}`;
  const src = asset(item.src);
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${t.gallery.open}: ${alt}`}
      className={`group relative block h-[clamp(240px,calc(100svh-var(--header-h)-340px),460px)] w-full overflow-hidden border-[5px] border-white bg-sky-soft shadow-[0_14px_30px_-18px_rgba(36,59,83,.55)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-1deg] md:h-[clamp(260px,calc(100svh-var(--header-h)-320px),540px)] ${frameShapes[index % frameShapes.length]}`}
      style={{ outline: `3px solid ${frameColors[index % frameColors.length]}`, outlineOffset: "-1px" }}
    >
      {item.type === "video" ? (
        <video src={src} poster={item.poster ? asset(item.poster) : undefined} muted playsInline preload="metadata" className="h-full w-full bg-black object-contain" />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} className="relative h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
        </>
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

export function GallerySection() {
  const { t } = useLang();
  const items = galleryItems;
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: items.length <= 1 });
  const [open, setOpen] = useState<number | null>(null);
  const label = t.gallery.photo;

  /** Текущий слайд и края ленты — по положению прокрутки. */
  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const slides = Array.from(el.children) as HTMLElement[];
    if (!slides.length) return;
    const left = el.scrollLeft;
    const pos = (s: HTMLElement) => s.offsetLeft - slides[0].offsetLeft;
    let idx = 0;
    slides.forEach((s, i) => {
      if (Math.abs(pos(s) - left) < Math.abs(pos(slides[idx]) - left)) idx = i;
    });
    // в конце ленты активным считаем последний слайд
    if (left + el.clientWidth >= el.scrollWidth - 4) idx = slides.length - 1;
    setActive(idx);
    setEdges({ start: left <= 4, end: left + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const scrollToSlide = (i: number) => {
    const el = trackRef.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    const first = el?.children[0] as HTMLElement | undefined;
    if (!el || !slide || !first) return;
    el.scrollTo({ left: slide.offsetLeft - first.offsetLeft, behavior: "smooth" });
  };

  /** Стрелки листают на ширину видимой части; на краях — переход в начало/конец. */
  const turn = (delta: number) => {
    const el = trackRef.current;
    if (!el) return;
    if (delta > 0 && edges.end) return el.scrollTo({ left: 0, behavior: "smooth" });
    if (delta < 0 && edges.start) return el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    el.scrollBy({ left: delta * el.clientWidth * 0.9, behavior: "smooth" });
  };

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      turn(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      turn(-1);
    }
  };

  const arrowClass =
    "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-ink shadow-md ring-1 ring-ink/5 transition-transform hover:bg-sun active:scale-95";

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

        {items.length > 0 && (
          <div className="relative mt-6 w-full lg:mt-8">
            {/* Лента: свайп на телефоне, тачпад/стрелки на десктопе. 1–2 фото на мобильных, 3–4 на десктопе. */}
            <ul
              ref={trackRef}
              tabIndex={0}
              onKeyDown={onKeyDown}
              aria-label={t.gallery.title}
              className="scrollbar-none relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto overscroll-x-contain px-4 pb-3 pt-2 outline-none sm:-mx-2 sm:scroll-px-2 sm:gap-4 sm:px-2 xl:gap-5"
            >
              {items.map((item, i) => (
                <li
                  key={item.src}
                  className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-2rem)/3)] xl:w-[calc((100%-3.75rem)/4)]"
                >
                  <Thumb item={item} index={i} label={label} onOpen={() => setOpen(i)} />
                </li>
              ))}
            </ul>

            {items.length > 1 && (
              <div className="mt-4 flex items-center justify-center gap-4">
                <button type="button" onClick={() => turn(-1)} aria-label={t.gallery.prev} className={`${arrowClass} hover:-translate-x-0.5`}>
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {items.map((item, i) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => scrollToSlide(i)}
                      aria-label={`${t.gallery.photo} ${i + 1}`}
                      aria-current={i === active ? "true" : undefined}
                      className={`h-3 rounded-full transition-all ${i === active ? "w-8 bg-coral-deep" : "w-3 bg-ink/20 hover:bg-ink/40"}`}
                    />
                  ))}
                </div>
                <button type="button" onClick={() => turn(1)} aria-label={t.gallery.next} className={`${arrowClass} hover:translate-x-0.5`}>
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>
            )}
            {items.length > 1 && <p className="mt-2 text-center text-xs font-bold text-ink-soft md:hidden">← {t.gallery.swipe} →</p>}
          </div>
        )}
      </div>

      <AnimatePresence>{open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}</AnimatePresence>

      <Wave className="block h-10 w-full md:h-16" color="#E3F8EF" variant={2} />
    </section>
  );
}
