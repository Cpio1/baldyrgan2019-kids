"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart, Languages, MessageCircleHeart, Sparkles, type LucideIcon } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { media } from "@/config/gallery";
import { asset } from "@/lib/asset";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { Balloon, Cloud, Compass, Flag, MapScroll, PaperPlane, Star, Wave } from "./DecorativeElements";

const stops: { icon: LucideIcon; color: string; deep: string; x: number; y: number }[] = [
  { icon: Sparkles, color: "#FF8B7B", deep: "#d9503e", x: 20, y: 70 },
  { icon: Languages, color: "#87CEEB", deep: "#2f8fbf", x: 42, y: 30 },
  { icon: Heart, color: "#A8E6CF", deep: "#2e9a72", x: 64, y: 66 },
  { icon: MessageCircleHeart, color: "#BBA4F5", deep: "#6f52cc", x: 84, y: 28 },
];

// Путь проходит через точки остановок (координаты в системе 0..100)
const routeD = "M4 88 C 12 84, 14 74, 20 70 S 34 34, 42 30 S 56 66, 64 66 S 76 30, 84 28 S 94 14, 96 10";

export function AboutSection() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const photo = media.aboutPhoto ?? media.mainPhoto2 ?? media.mainPhoto;

  return (
    <section id="about" className="relative isolate overflow-x-clip bg-milk">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-[48%_52%_60%_40%/50%_40%_60%_50%] bg-mint-soft" />
        <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-[60%_40%_45%_55%/45%_60%_40%_55%] bg-sun-soft" />
        <Cloud className="absolute right-[8%] top-8 w-24 md:w-32" variant={2} color="#DFF3FB" />
        <Star className="absolute left-[46%] top-12 w-5 animate-twinkle" color="#BBA4F5" />
        <Balloon className="absolute bottom-16 left-[3%] hidden w-10 animate-float md:block" color="#FFD65C" />
      </div>

      <div className="screen mx-auto grid max-w-[1280px] items-center gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:py-10 xl:px-12">
        {/* Текст */}
        <div>
          <SectionHeading eyebrow={t.stop(1)} title={t.about.title} align="left" flagColor="#A8E6CF" className="max-lg:mx-auto max-lg:text-center [&>div]:max-lg:justify-center" />
          <Reveal delay={0.1} className="mt-4 space-y-3 text-[clamp(0.95rem,0.9rem+0.2vw,1.06rem)] font-semibold leading-relaxed text-ink-soft max-lg:text-center">
            <p className="font-bold text-ink">{t.about.lead}</p>
            <p>{t.about.text}</p>
            <p className="inline-flex items-center gap-2 rounded-2xl bg-sky-soft px-3 py-2 text-ink">
              <Languages className="h-5 w-5 shrink-0 text-sky-deep" aria-hidden />
              {t.about.langs}
            </p>
          </Reveal>

          {photo && (
            <Reveal delay={0.2} className="relative mx-auto mt-6 w-full max-w-sm lg:mx-0 lg:max-w-[min(360px,calc((100svh-var(--header-h))*0.42))]">
              <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[30px_60px_30px_60px] bg-mint" aria-hidden />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[30px_60px_30px_60px] border-[6px] border-white shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(photo)} alt={t.about.photoAlt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
              <PaperPlane className="absolute -right-6 -top-6 w-12 animate-bob" />
            </Reveal>
          )}
        </div>

        {/* Карта приключений */}
        <Reveal delay={0.1} className="relative">
          <div className="relative rounded-[36px_48px_40px_32px] bg-[#fff8e1] p-4 shadow-[0_20px_50px_-28px_rgba(36,59,83,.5)] ring-2 ring-[#f1dc9c] sm:p-6">
            <div className="paper-dots absolute inset-0 rounded-[inherit]" aria-hidden />
            <div className="relative mb-2 flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-base font-bold text-ink sm:text-lg">
                <MapScroll className="w-9" />
                {t.about.mapTitle}
              </span>
              <Compass className="w-11 animate-[spin_24s_linear_infinite] motion-desktop sm:w-14" />
            </div>

            {/* Десктоп / планшет: маршрут */}
            <div className="relative hidden aspect-[16/10] w-full md:block">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
                <path d={routeD} fill="none" stroke="#e9d9a8" strokeWidth="14" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
                <motion.path
                  d={routeD}
                  fill="none"
                  stroke="#FF8B7B"
                  strokeWidth="3"
                  strokeDasharray="2 10"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  initial={reduce ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </svg>

              {/* старт */}
              <div className="absolute bottom-[4%] left-[0%] flex items-center gap-1">
                <span className="rounded-full bg-ink px-2.5 py-1 text-xs font-extrabold text-white">{t.about.start}</span>
              </div>
              {/* финиш */}
              <Flag className="absolute right-[1%] top-[-4%] w-8" color="#FFD65C" />

              {stops.map((s, i) => {
                const Icon = s.icon;
                const labelBelow = s.y < 50;
                return (
                  <motion.div
                    key={i}
                    className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                    style={{ left: `${s.x}%`, top: `${s.y}%` }}
                    initial={reduce ? false : { opacity: 0, scale: 0.4 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.35, type: "spring", stiffness: 260, damping: 16 }}
                  >
                    <motion.div whileHover={{ scale: 1.1, rotate: -6 }} className={`flex flex-col items-center ${labelBelow ? "" : "flex-col-reverse"}`}>
                      <span
                        className="relative flex h-14 w-14 items-center justify-center rounded-full border-4 border-white shadow-lg lg:h-16 lg:w-16"
                        style={{ backgroundColor: s.color }}
                      >
                        <Icon className="h-7 w-7" style={{ color: "#243B53" }} aria-hidden />
                        <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs font-extrabold text-white">
                          {i + 1}
                        </span>
                      </span>
                      <span
                        key={lang}
                        className={`${labelBelow ? "mt-2" : "mb-2"} w-max max-w-[150px] rounded-xl bg-white px-3 py-1.5 text-center text-sm font-extrabold leading-tight text-ink shadow-md`}
                        style={{ borderBottom: `4px solid ${s.color}` }}
                      >
                        {t.about.perks[i]}
                      </span>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>

            {/* Мобильные: вертикальный маршрут */}
            <ol className="relative space-y-3 md:hidden">
              <span className="absolute bottom-6 left-[26px] top-6 border-l-[3px] border-dashed border-coral/60" aria-hidden />
              {stops.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className={`relative flex items-center gap-3 ${i % 2 ? "pl-4" : ""}`}
                  >
                    <span className="relative flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-4 border-white shadow-md" style={{ backgroundColor: s.color }}>
                      <Icon className="h-6 w-6 text-ink" aria-hidden />
                    </span>
                    <span className="rounded-xl bg-white px-3 py-2 text-[0.95rem] font-extrabold text-ink shadow-sm" style={{ borderBottom: `3px solid ${s.color}` }}>
                      {t.about.perks[i]}
                    </span>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </Reveal>
      </div>

      <Wave className="block h-10 w-full md:h-16" color="#DFF3FB" variant={1} />
    </section>
  );
}
