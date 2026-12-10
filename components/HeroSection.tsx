"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { media } from "@/config/gallery";
import { asset } from "@/lib/asset";
import { site } from "@/config/site";
import { Balloon, Cloud, DashedPath, Mountains, Plane, Sparkle, Star, Sun, Rainbow, HotAirBalloon } from "./DecorativeElements";

const factColors = ["#FF8B7B", "#87CEEB", "#FFD65C", "#BBA4F5"];

/** Иллюстрация вместо фото, пока в public нет main-page.* (не фотография — рисунок). */
function KindergartenIllustration() {
  return (
    <svg viewBox="0 0 400 340" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe6f6" />
          <stop offset="1" stopColor="#f3fbff" />
        </linearGradient>
      </defs>
      <rect width="400" height="340" fill="url(#hero-sky)" />
      <circle cx="320" cy="70" r="34" fill="#FFD65C" />
      <path d="M40 90c-10 0-16-6-16-14s7-14 15-14c3-10 12-16 22-16 9 0 17 6 20 14 9 0 16 7 16 16s-7 14-16 14z" fill="#fff" />
      <path d="M0 260c60-40 120-40 200-10s140 20 200-10v100H0z" fill="#A8E6CF" />
      <path d="M0 290c80-20 160-20 240 0s120 10 160 0v50H0z" fill="#7fd3b1" />
      {/* здание */}
      <rect x="110" y="150" width="190" height="125" rx="10" fill="#FFFDF5" />
      <path d="M96 156l109-72 109 72z" fill="#FF8B7B" />
      <path d="M96 156l109-72 109 72" fill="none" stroke="#d9503e" strokeWidth="6" strokeLinejoin="round" />
      <circle cx="205" cy="128" r="16" fill="#FFD65C" />
      <text x="205" y="134" textAnchor="middle" fontSize="16" fontWeight="800" fill="#243B53">Б</text>
      <rect x="130" y="180" width="42" height="36" rx="8" fill="#87CEEB" />
      <rect x="238" y="180" width="42" height="36" rx="8" fill="#87CEEB" />
      <path d="M151 180v36M130 198h42M259 180v36M238 198h42" stroke="#fff" strokeWidth="3" />
      <path d="M186 275v-46a19 19 0 0 1 38 0v46z" fill="#BBA4F5" />
      <circle cx="216" cy="254" r="3" fill="#fff" />
      <rect x="128" y="232" width="46" height="10" rx="5" fill="#FFD65C" />
      <rect x="236" y="232" width="46" height="10" rx="5" fill="#A8E6CF" />
      {/* деревья */}
      <circle cx="66" cy="232" r="26" fill="#7fd3b1" />
      <rect x="62" y="248" width="8" height="30" rx="4" fill="#C98D5A" />
      <circle cx="346" cy="236" r="22" fill="#8fdcbc" />
      <rect x="342" y="250" width="8" height="26" rx="4" fill="#C98D5A" />
      {/* флажки */}
      <path d="M112 152c30 16 156 16 186 0" fill="none" stroke="#243B53" strokeOpacity=".3" strokeWidth="1.5" />
      {["#FFD65C", "#87CEEB", "#A8E6CF", "#BBA4F5", "#FF8B7B", "#FFD65C"].map((c, i) => (
        <path key={i} d={`M${128 + i * 30} ${158 + Math.sin((i / 5) * Math.PI) * 9}l14 0-7 13z`} fill={c} />
      ))}
    </svg>
  );
}

export function HeroSection() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const hasPhoto = Boolean(media.mainPhoto);

  return (
    <section
      id="home"
      aria-label={site.shortName}
      className="relative isolate overflow-x-clip bg-gradient-to-b from-sky-soft via-[#eef9fd] to-milk pt-[var(--header-h)]"
    >
      {/* Фон: солнце, облака, радуга, звёзды */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <Sun className="absolute left-[3%] top-[calc(var(--header-h)+12px)] w-16 md:w-24" />
        <Cloud className="absolute top-[18%] w-28 animate-drift opacity-90 md:w-44" variant={0} />
        <Cloud className="absolute top-[52%] hidden w-36 animate-drift-slow opacity-80 md:block" style={{ animationDelay: "-40s" }} variant={2} />
        <Cloud className="absolute right-[38%] top-[11%] hidden w-24 opacity-80 lg:block" variant={1} />
        <Star className="absolute left-[44%] top-[16%] w-5 animate-twinkle md:w-7" />
        <Star className="absolute left-[8%] top-[62%] hidden w-5 animate-twinkle md:block" color="#BBA4F5" style={{ animationDelay: "1s" }} />
        <Sparkle className="absolute right-[6%] top-[22%] w-4 animate-twinkle md:w-6" color="#FFD65C" style={{ animationDelay: ".6s" }} />
        <Rainbow className="absolute -left-6 bottom-[16%] hidden w-40 opacity-70 lg:block" />
      </div>

      <div className="screen relative mx-auto grid max-w-[1320px] items-center gap-6 px-5 pb-24 pt-5 sm:px-8 md:pb-32 lg:grid-cols-[1.02fr_1fr] lg:gap-10 lg:pb-[clamp(6rem,14vh,9rem)] lg:pt-4 xl:px-12">
        {/* Текст */}
        <div className="relative z-10 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-extrabold text-ink-soft shadow-sm ring-1 ring-ink/5 sm:text-sm"
          >
            <span className="h-2 w-2 rounded-full bg-mint-deep" />
            {site.fullName[lang]}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-[clamp(2.4rem,1.6rem+3vw,4.1rem)] font-bold leading-[1.02] text-ink lg:whitespace-nowrap [@media(min-width:1024px)_and_(max-height:760px)]:text-[3.3rem]"
          >
            Балдырған{" "}
            <span className="relative inline-block text-coral-deep">
              2019
              <svg viewBox="0 0 200 20" className="absolute -bottom-2 left-0 w-full" aria-hidden>
                <path d="M4 14c40-10 80-10 120-4s56 4 72-4" fill="none" stroke="#FFD65C" strokeWidth="7" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            key={`tag-${lang}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mx-auto mt-4 max-w-xl text-balance font-display text-[clamp(1.1rem,0.95rem+0.75vw,1.55rem)] font-bold leading-snug text-sky-deep lg:mx-0 [@media(min-width:1024px)_and_(max-height:760px)]:mt-3"
          >
            {t.hero.tagline}
          </motion.p>
          <motion.p
            key={`text-${lang}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mx-auto mt-3 max-w-lg text-balance text-[clamp(0.95rem,0.9rem+0.25vw,1.1rem)] font-semibold leading-relaxed text-ink-soft lg:mx-0"
          >
            {t.hero.text}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-5 flex flex-row items-stretch justify-center gap-2.5 sm:mt-6 sm:gap-3 sm:items-center lg:justify-start [@media(min-width:1024px)_and_(max-height:760px)]:mt-5"
          >
            <a
              href="#about"
              className="group inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-sun px-4 py-3 text-[0.95rem] sm:flex-none sm:px-6 sm:text-base font-extrabold text-ink shadow-[0_6px_0_-1px_#e0b53a] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none"
            >
              {t.hero.about}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <a
              href="#contacts"
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-[0.95rem] sm:flex-none sm:px-6 sm:text-base font-extrabold text-ink shadow-[0_6px_0_-1px_rgba(36,59,83,.15)] ring-2 ring-coral/60 transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
            >
              <MessageCircle className="h-5 w-5 text-coral-deep" aria-hidden />
              {t.hero.contact}
            </a>
          </motion.div>

          {/* Факты */}
          <ul className="mx-auto mt-5 grid max-w-xl grid-cols-4 gap-1.5 sm:mt-6 sm:gap-2.5 lg:mx-0 [@media(min-width:1024px)_and_(max-height:760px)]:mt-5">
            {t.hero.facts.map((f, i) => (
              <motion.li
                key={`${lang}-${i}`}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.32 + i * 0.07, type: "spring", stiffness: 260, damping: 18 }}
                whileHover={{ y: -4, rotate: i % 2 ? 2 : -2 }}
                className="relative flex flex-col items-center justify-center rounded-[20px_26px_18px_24px] bg-white/90 px-1 py-2 sm:px-2 sm:py-2.5 text-center shadow-[0_8px_20px_-14px_rgba(36,59,83,.5)] ring-1 ring-ink/5"
              >
                <span className="absolute -top-1.5 left-1/2 h-3 w-8 -translate-x-1/2 rounded-full" style={{ backgroundColor: factColors[i] }} />
                <span className="font-display text-[0.95rem] font-bold leading-tight text-ink sm:text-xl">{f.value}</span>
                <span className="text-[0.66rem] font-bold leading-tight text-ink-soft sm:text-xs">{f.label}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Фото в фигурной рамке */}
        <div className="relative mx-auto w-full max-w-[min(320px,78vw)] sm:max-w-[min(460px,80vw)] lg:max-w-[min(560px,calc((100svh-var(--header-h)-170px)*1.15))]">
          {/* траектория самолётика */}
          <DashedPath
            viewBox="0 0 500 420"
            d="M-20 380C40 300 10 200 110 150S330 170 360 80 460 10 520 -10"
            className="pointer-events-none absolute -inset-6 z-0 h-[calc(100%+3rem)] w-[calc(100%+3rem)]"
            color="#2f8fbf"
            opacity={0.45}
          />
          <motion.div
            className="pointer-events-none absolute -right-2 -top-6 z-20 w-20 md:-right-6 md:w-28"
            animate={reduce ? undefined : { x: [0, -16, 0], y: [0, 10, 0], rotate: [-6, -2, -6] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <Plane className="w-full" color="#FF8B7B" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <div className="absolute inset-0 translate-x-3 translate-y-4 rounded-[58%_42%_47%_53%/46%_52%_48%_54%] bg-sun" aria-hidden />
            <div className="absolute inset-0 -translate-x-3 -translate-y-2 rounded-[44%_56%_52%_48%/55%_43%_57%_45%] bg-lilac/60" aria-hidden />
            <div className="relative aspect-[10/9] overflow-hidden rounded-[58%_42%_47%_53%/46%_52%_48%_54%] border-[7px] border-white bg-sky-soft shadow-[0_24px_50px_-24px_rgba(36,59,83,.55)]">
              {hasPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(media.mainPhoto!)} alt={t.hero.photoAlt} className="h-full w-full object-cover" fetchPriority="high" />
              ) : (
                <KindergartenIllustration />
              )}
            </div>
            {media.mainPhoto2 && (
              <div className="absolute -bottom-4 -left-4 w-[34%] overflow-hidden rounded-full border-[6px] border-white shadow-xl ring-4 ring-mint">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(media.mainPhoto2)} alt={t.hero.photoAlt} className="aspect-square h-full w-full object-cover" />
              </div>
            )}
          </motion.div>

          {/* шары и звёзды вокруг фото */}
          <Balloon className="absolute -left-3 top-[8%] z-20 w-10 animate-float md:-left-8 md:w-14" color="#FF8B7B" />
          <Balloon className="absolute -left-10 top-[30%] z-0 hidden w-10 animate-float md:block" color="#87CEEB" style={{ animationDelay: "-2s" }} />
          <HotAirBalloon className="absolute -right-4 bottom-[18%] z-20 w-14 animate-bob md:-right-10 md:w-20" color="#BBA4F5" stripe="#FFD65C" />
          <Star className="absolute -top-3 left-[30%] z-20 w-7 animate-twinkle" />
          <Star className="absolute bottom-[4%] right-[24%] z-20 w-6 animate-twinkle" color="#FF8B7B" style={{ animationDelay: ".8s" }} />
          <Cloud className="absolute -bottom-6 left-[12%] z-20 w-28 md:w-36" variant={1} />
        </div>
      </div>

      {/* Горы и облака внизу */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-0" aria-hidden>
        <Cloud className="absolute bottom-[38%] left-[18%] hidden w-32 opacity-90 md:block" variant={2} />
        <Cloud className="absolute bottom-[34%] right-[10%] w-24 opacity-90 md:w-36" variant={0} />
        <Mountains className="block h-[70px] w-full md:h-[110px] lg:h-[clamp(80px,13vh,130px)]" />
        <div className="h-3 bg-[#7fd3b1]" />
      </div>

      <a
        href="#about"
        aria-label={t.hero.scroll}
        className="absolute bottom-3 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-xs font-extrabold text-ink shadow md:flex"
      >
        {t.hero.scroll}
        <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden />
      </a>
    </section>
  );
}
