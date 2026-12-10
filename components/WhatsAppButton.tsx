"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { site } from "@/config/site";
import { WhatsAppIcon } from "./BrandIcons";

/** Плавающая кнопка WhatsApp в виде воздушного шара с выбором номера. */
export function WhatsAppButton() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const [hidden, setHidden] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Облачко-подсказка появляется ненадолго через пару секунд после загрузки
  useEffect(() => {
    const show = window.setTimeout(() => setHint(true), 2500);
    const hide = window.setTimeout(() => setHint(false), 11000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  // В разделе «Контакты» есть свои кнопки WhatsApp — плавающую кнопку прячем, чтобы не перекрывать карту
  useEffect(() => {
    const el = document.getElementById("contacts");
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      setHidden(entry.isIntersecting);
      if (entry.isIntersecting) setOpen(false);
    }, { rootMargin: "0px 0px -35% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className={`fixed z-40 flex flex-col items-end transition-all duration-300 ${hidden ? "pointer-events-none translate-y-6 opacity-0" : ""}`}
      aria-hidden={hidden || undefined}
      style={{ right: "max(0.75rem, env(safe-area-inset-right))", bottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="whatsapp-popup"
            role="dialog"
            aria-label={t.whatsapp.choose}
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="mb-3 w-[min(290px,calc(100vw-1.5rem))] origin-bottom-right rounded-[26px] bg-white p-4 shadow-[0_20px_50px_-18px_rgba(36,59,83,.5)] ring-1 ring-ink/5"
          >
            <div className="mb-3 flex items-start justify-between gap-2">
              <div>
                <p className="font-display text-base font-bold text-ink">{t.whatsapp.question}</p>
                <p className="text-xs font-semibold text-ink-soft">{t.whatsapp.choose}</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label={t.whatsapp.close} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink hover:bg-ink/10">
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="space-y-2">
              {site.phones.map((p, i) => (
                <li key={p.tel}>
                  <a
                    href={p.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.whatsapp.open}: ${p.display}`}
                    className="flex min-h-12 items-center gap-3 rounded-2xl bg-[#e8f8ee] px-3 py-2.5 font-extrabold text-ink transition-colors hover:bg-[#d4f2e0]"
                  >
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full text-white ${i ? "bg-sky-deep" : "bg-[#1fa855]"}`}>
                      <WhatsAppIcon className="h-5 w-5" />
                    </span>
                    <span className="flex-1 whitespace-nowrap">{p.display}</span>
                    <ChevronRight className="h-4 w-4 text-ink-soft" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative flex items-end gap-2">
        {/* облачко с вопросом */}
        <AnimatePresence>
          {hint && !open && (
            <motion.button
              type="button"
              onClick={() => setOpen(true)}
              initial={{ opacity: 0, x: 10, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.9 }}
              className="relative mb-8 hidden rounded-[22px] bg-white px-4 py-2 font-display text-sm font-bold text-ink shadow-[0_10px_24px_-12px_rgba(36,59,83,.45)] ring-1 ring-ink/5 sm:block"
            >
              {t.whatsapp.question}
              <span className="absolute -right-1.5 bottom-3 h-3.5 w-3.5 rotate-45 rounded-sm bg-white" aria-hidden />
              <span className="absolute -bottom-2 left-4 h-4 w-4 rounded-full bg-white shadow-sm" aria-hidden />
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="whatsapp-popup"
          aria-label={`WhatsApp — ${t.whatsapp.question}`}
          animate={reduce ? undefined : { y: [0, -6, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          whileTap={{ scale: 0.92 }}
          className="relative flex flex-col items-center"
        >
          {/* пульсация */}
          {!reduce && <span className="absolute left-1/2 top-0 h-14 w-14 -translate-x-1/2 animate-ping rounded-full bg-[#25d366]/30 [animation-duration:2.4s]" aria-hidden />}
          {/* шар */}
          <span className="relative flex h-14 w-14 items-center justify-center rounded-[50%_50%_48%_48%/55%_55%_45%_45%] bg-gradient-to-b from-[#3ee07f] to-[#1fa855] text-white shadow-[0_10px_20px_-8px_rgba(20,122,60,.7)] ring-4 ring-white">
            <WhatsAppIcon className="h-7 w-7" />
            <span className="absolute left-2.5 top-2 h-3.5 w-2 rotate-[25deg] rounded-full bg-white/50" aria-hidden />
          </span>
          {/* узелок и ниточка */}
          <span className="-mt-0.5 h-0 w-0 border-x-[5px] border-b-[6px] border-x-transparent border-b-[#1fa855]" aria-hidden />
          <svg viewBox="0 0 10 16" className="h-3 w-2.5" aria-hidden>
            <path d="M5 0c-3 4 3 8 0 16" stroke="#243B53" strokeOpacity=".4" strokeWidth="1.4" fill="none" />
          </svg>
        </motion.button>
      </div>
    </div>
  );
}
