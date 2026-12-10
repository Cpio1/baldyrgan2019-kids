"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AudioLines, MessagesSquare, UserRound, type LucideIcon } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { Cloud, Sparkle, Star, Wave } from "./DecorativeElements";

const cubes = [
  { ch: "Ә", bg: "#FFD65C", edge: "#e0b53a", rot: -8 },
  { ch: "Ғ", bg: "#87CEEB", edge: "#5fb3d6", rot: 6 },
  { ch: "Қ", bg: "#FF8B7B", edge: "#e46a59", rot: -4 },
  { ch: "Ң", bg: "#A8E6CF", edge: "#7fcfb0", rot: 7 },
  { ch: "Ө", bg: "#BBA4F5", edge: "#9a82e0", rot: -6 },
  { ch: "Ү", bg: "#FFD65C", edge: "#e0b53a", rot: 4 },
];

const items: { icon: LucideIcon; color: string; tail: string }[] = [
  { icon: MessagesSquare, color: "#BBA4F5", tail: "left" },
  { icon: AudioLines, color: "#87CEEB", tail: "center" },
  { icon: UserRound, color: "#FFD65C", tail: "right" },
];

/** Мультяшное лицо с «звуковыми» волнами — иллюстрация артикуляционного упражнения. */
function TalkingFace() {
  return (
    <svg viewBox="0 0 200 170" className="h-full w-full" aria-hidden="true">
      <circle cx="80" cy="88" r="60" fill="#FFE1C8" />
      <path d="M26 70c4-36 30-54 58-54 30 0 52 20 54 46-14-14-30-20-48-18-20 2-40 10-64 26z" fill="#6b4a3a" />
      <circle cx="58" cy="84" r="6" fill="#243B53" />
      <circle cx="98" cy="84" r="6" fill="#243B53" />
      <circle cx="60" cy="82" r="2" fill="#fff" />
      <circle cx="100" cy="82" r="2" fill="#fff" />
      <circle cx="44" cy="104" r="9" fill="#FF8B7B" opacity=".45" />
      <circle cx="114" cy="104" r="9" fill="#FF8B7B" opacity=".45" />
      <ellipse cx="78" cy="116" rx="14" ry="12" fill="#c0392b" />
      <ellipse cx="78" cy="122" rx="8" ry="5" fill="#ff8b7b" />
      <path d="M150 92c8 8 8 24 0 32M164 82c14 14 14 38 0 52M178 72c20 20 20 52 0 72" fill="none" stroke="#6f52cc" strokeWidth="5" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

function OpenBook() {
  return (
    <svg viewBox="0 0 120 80" className="h-full w-full" aria-hidden="true">
      <path d="M60 18C46 8 24 6 6 10v58c18-4 40-2 54 8z" fill="#fff" stroke="#87CEEB" strokeWidth="3" strokeLinejoin="round" />
      <path d="M60 18c14-10 36-12 54-8v58c-18-4-40-2-54 8z" fill="#fff" stroke="#87CEEB" strokeWidth="3" strokeLinejoin="round" />
      <path d="M60 18v58" stroke="#87CEEB" strokeWidth="3" />
      <text x="32" y="48" textAnchor="middle" fontSize="22" fontWeight="800" fill="#FF8B7B" fontFamily="Nunito Variable, sans-serif">А</text>
      <text x="88" y="48" textAnchor="middle" fontSize="22" fontWeight="800" fill="#6f52cc" fontFamily="Nunito Variable, sans-serif">Б</text>
      <path d="M18 58h28M74 58h28" stroke="#BBA4F5" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function SpeechTherapistSection() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();

  return (
    <section id="speech" className="relative isolate overflow-x-clip bg-gradient-to-br from-lilac-soft via-[#eef4ff] to-sky-soft">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -right-24 -top-10 h-80 w-80 rounded-full bg-sun-soft/80" />
        <div className="absolute -bottom-20 left-[-6rem] h-72 w-72 rounded-[50%_40%_60%_45%] bg-lilac/30" />
        <Cloud className="absolute left-[40%] top-6 w-24 md:w-32" variant={1} />
        <Star className="absolute right-[10%] top-[40%] w-6 animate-twinkle" />
        <Star className="absolute left-[6%] top-[14%] w-5 animate-twinkle" color="#BBA4F5" style={{ animationDelay: ".7s" }} />
        <Sparkle className="absolute bottom-[18%] right-[40%] w-5 animate-twinkle" color="#FFD65C" style={{ animationDelay: "1.4s" }} />
        {["А", "Б", "Ү", "Ы", "Ш"].map((l, i) => (
          <span
            key={l}
            className="absolute hidden font-display text-4xl font-bold opacity-20 lg:block"
            style={{ left: `${[30, 52, 88, 4, 70][i]}%`, top: `${[80, 16, 74, 48, 88][i]}%`, color: ["#6f52cc", "#2f8fbf", "#d9503e", "#2e9a72", "#c98d00"][i], transform: `rotate(${i * 13 - 20}deg)` }}
          >
            {l}
          </span>
        ))}
      </div>

      <div className="screen mx-auto grid max-w-[1280px] items-center gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:py-10 xl:px-12">
        {/* Иллюстрация */}
        <Reveal className="relative order-2 mx-auto w-full max-w-[520px] lg:order-1 lg:max-w-[min(520px,calc((100svh-var(--header-h))*0.8))]">
          <div className="relative aspect-[1/0.86]">
            {/* большое облачко-реплика */}
            <div className="absolute left-[4%] top-[2%] w-[60%]">
              <div className="relative rounded-[48px] bg-white px-5 py-4 shadow-[0_16px_40px_-24px_rgba(36,59,83,.6)]">
                <p className="text-center font-display text-[clamp(1.6rem,1.2rem+1.6vw,2.6rem)] font-bold tracking-wider" aria-hidden>
                  <span className="text-coral-deep">Ә</span>
                  <span className="text-sky-deep">-</span>
                  <span className="text-lilac-deep">Ү</span>
                  <span className="text-sky-deep">-</span>
                  <span className="text-mint-deep">Ө</span>
                </p>
                <span className="absolute -bottom-3 left-[30%] h-7 w-7 rotate-45 rounded-sm bg-white" aria-hidden />
              </div>
            </div>
            <motion.div
              className="absolute bottom-[6%] left-[2%] w-[56%]"
              animate={reduce ? undefined : { rotate: [-2, 2, -2] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <TalkingFace />
            </motion.div>
            <div className="absolute right-[4%] top-[8%] w-[30%] animate-bob motion-desktop">
              <OpenBook />
            </div>
            {/* кубики */}
            <div className="absolute bottom-[4%] right-0 grid w-[42%] grid-cols-3 gap-1.5">
              {cubes.map((c, i) => (
                <motion.span
                  key={c.ch}
                  initial={reduce ? false : { opacity: 0, y: -30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.08, type: "spring", stiffness: 260, damping: 14 }}
                  whileHover={{ y: -6, rotate: 0 }}
                  className="flex aspect-square items-center justify-center rounded-xl font-display text-[clamp(1.2rem,0.9rem+1.2vw,2rem)] font-bold text-ink"
                  style={{ backgroundColor: c.bg, boxShadow: `inset 0 -6px 0 ${c.edge}, 0 8px 14px -8px rgba(36,59,83,.5)`, rotate: `${c.rot}deg` }}
                  aria-hidden
                >
                  {c.ch}
                </motion.span>
              ))}
            </div>
            {/* маленькие диалоговые пузырьки */}
            <span className="absolute left-[56%] top-[40%] rounded-2xl rounded-bl-sm bg-sun px-3 py-1.5 font-display text-sm font-bold text-ink shadow-md animate-float motion-desktop" aria-hidden>
              Сәлем!
            </span>
            <span
              className="absolute left-[60%] top-[56%] hidden rounded-2xl rounded-bl-sm bg-sky px-3 py-1.5 font-display text-sm font-bold text-ink shadow-md animate-float motion-desktop sm:block"
              style={{ animationDelay: "-2s" }}
              aria-hidden
            >
              Привет!
            </span>
          </div>
        </Reveal>

        {/* Текст */}
        <div className="order-1 lg:order-2">
          <SectionHeading eyebrow={`${t.stop(4)} · ${t.speech.eyebrow}`} title={t.speech.title} align="left" flagColor="#BBA4F5" className="max-lg:mx-auto max-lg:text-center [&>div]:max-lg:justify-center" />
          <Reveal delay={0.1} className="mt-4 space-y-2.5 text-[clamp(0.95rem,0.9rem+0.2vw,1.06rem)] font-semibold leading-relaxed text-ink-soft max-lg:text-center">
            <p className="font-bold text-ink">{t.speech.lead}</p>
            <p>{t.speech.text}</p>
          </Reveal>

          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {items.map((it, i) => {
              const Icon = it.icon;
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 200, damping: 16 }}
                  whileHover={{ y: -6, rotate: i === 1 ? 0 : i === 0 ? -2 : 2 }}
                  className="relative flex items-center gap-3 rounded-[26px] bg-white px-4 py-3 shadow-[0_12px_26px_-18px_rgba(36,59,83,.55)] sm:flex-col sm:px-3 sm:py-4 sm:text-center"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl" style={{ backgroundColor: it.color }}>
                    <Icon className="h-6 w-6 text-ink" aria-hidden />
                  </span>
                  <span key={lang} className="text-[0.98rem] font-extrabold leading-tight text-ink">
                    {t.speech.items[i]}
                  </span>
                  {/* хвостик пузырька */}
                  <span
                    className="absolute -bottom-2 hidden h-5 w-5 rotate-45 rounded-sm bg-white sm:block"
                    style={{ left: it.tail === "left" ? "22%" : it.tail === "center" ? "calc(50% - 10px)" : "auto", right: it.tail === "right" ? "22%" : "auto" }}
                    aria-hidden
                  />
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>

      <Wave className="block h-10 w-full md:h-16" color="#FFFDF5" variant={1} />
    </section>
  );
}
