"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { SectionHeading } from "./SectionHeading";
import { Berry, Cloud, DashedPath, Sun, Wave } from "./DecorativeElements";

const meals = [
  { img: "/images/food/breakfast.png", color: "#FFD65C", soft: "#FFF1BF", shape: "rounded-[46%_54%_42%_58%/55%_45%_55%_45%]" },
  { img: "/images/food/second-breakfast.png", color: "#A8E6CF", soft: "#DDF6EB", shape: "rounded-[55%_45%_52%_48%/45%_58%_42%_55%]" },
  { img: "/images/food/lunch.png", color: "#FF8B7B", soft: "#FFE1DB", shape: "rounded-[42%_58%_55%_45%/52%_44%_56%_48%]" },
  { img: "/images/food/snack.png", color: "#BBA4F5", soft: "#ECE5FD", shape: "rounded-[58%_42%_46%_54%/48%_56%_44%_52%]" },
];

const floaters = [
  { src: "/images/food/strawberry.png", cls: "left-[3%] top-[16%] w-10 md:w-14" },
  { src: "/images/food/carrot.png", cls: "right-[4%] top-[58%] w-10 md:w-14 rotate-12" },
  { src: "/images/food/tangerine.png", cls: "left-[6%] bottom-[14%] hidden md:block w-12" },
  { src: "/images/food/banana.png", cls: "right-[14%] top-[10%] hidden lg:block w-12 -rotate-12" },
  { src: "/images/food/cherries.png", cls: "left-[30%] top-[6%] hidden lg:block w-10" },
  { src: "/images/food/green-apple.png", cls: "right-[30%] bottom-[8%] hidden lg:block w-10" },
];

export function FoodSection() {
  const { t, lang } = useLang();

  return (
    <section id="food" className="relative isolate overflow-x-clip bg-gradient-to-b from-sun-soft via-[#fff9e3] to-milk">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <Sun className="absolute right-[3%] top-4 w-16 md:w-24" />
        <Cloud className="absolute left-[12%] top-[6%] hidden w-28 md:block" variant={0} />
        <Cloud className="absolute bottom-[22%] right-[8%] hidden w-32 lg:block" variant={2} />
        {floaters.map((f, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={f.src} src={asset(f.src)} alt="" loading="lazy" className={`absolute animate-float motion-desktop ${f.cls}`} style={{ animationDelay: `${-i * 1.3}s` }} />
        ))}
        <Berry className="absolute left-[18%] top-[48%] hidden w-6 lg:block" color="#BBA4F5" />
        <Berry className="absolute right-[20%] top-[40%] hidden w-5 lg:block" />
      </div>

      <div className="screen mx-auto flex max-w-[1280px] flex-col justify-center px-4 py-12 sm:px-8 lg:py-8 xl:px-12">
        <SectionHeading eyebrow={t.stop(3)} title={t.food.title} text={t.food.text} flagColor="#FFD65C" />

        <div className="relative mt-8 lg:mt-[clamp(1.5rem,5vh,3.5rem)]">
          <DashedPath
            viewBox="0 0 1000 100"
            d="M60 50C200 -10 300 110 380 50S560 -10 620 50 800 110 940 50"
            className="pointer-events-none absolute inset-x-0 top-[22%] hidden h-[30%] w-full lg:block"
            color="#d9503e"
            opacity={0.4}
          />
          <ol className="relative grid grid-cols-2 gap-x-3 gap-y-6 lg:grid-cols-4 lg:gap-6">
            {meals.map((m, i) => (
              <motion.li
                key={m.img}
                initial={{ opacity: 0, y: 30, rotate: i % 2 ? 3 : -3 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.12, type: "spring", stiffness: 150, damping: 15 }}
                className={i % 2 ? "lg:translate-y-6" : ""}
              >
                <motion.div
                  whileHover="hover"
                  initial="rest"
                  animate="rest"
                  className="group flex cursor-default flex-col items-center text-center"
                >
                  <motion.div
                    variants={{ rest: { rotate: 0, scale: 1 }, hover: { rotate: [0, -4, 4, -2, 0], scale: 1.05 } }}
                    transition={{ duration: 0.6 }}
                    className={`relative flex aspect-square w-[min(100%,clamp(130px,26vh,230px))] items-center justify-center ${m.shape} border-[6px] border-white shadow-[0_18px_34px_-20px_rgba(36,59,83,.55)]`}
                    style={{ backgroundColor: m.soft }}
                  >
                    <span className="absolute inset-[12%] rounded-full bg-white/70" aria-hidden />
                    <motion.img
                      src={asset(m.img)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      variants={{ rest: { y: 0 }, hover: { y: -10 } }}
                      transition={{ type: "spring", stiffness: 300, damping: 12 }}
                      className="relative w-[62%] drop-shadow-[0_10px_8px_rgba(36,59,83,.2)]"
                    />
                    <span
                      className="absolute -left-1 -top-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white font-display text-lg font-bold text-ink shadow"
                      style={{ backgroundColor: m.color }}
                    >
                      {i + 1}
                    </span>
                  </motion.div>
                  <h3
                    key={lang}
                    className="mt-3 rounded-2xl bg-white px-4 py-2 font-display text-[clamp(1rem,0.9rem+0.45vw,1.3rem)] font-bold leading-tight text-ink shadow-sm"
                    style={{ borderBottom: `4px solid ${m.color}` }}
                  >
                    {t.food.meals[i]}
                  </h3>
                </motion.div>
              </motion.li>
            ))}
          </ol>
        </div>
        <p className="mt-8 text-center text-xs font-semibold text-ink-soft/80 lg:mt-12">{t.food.note}</p>
      </div>

      <Wave className="block h-10 w-full md:h-16" color="#EFE9FE" variant={0} />
    </section>
  );
}
