"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { groups, type GroupIcon } from "@/config/groups";
import { SectionHeading } from "./SectionHeading";
import { Boat, Cloud, DashedPath, HotAirBalloon, Island, Plane, Rainbow, Sparkle, Star, Wave } from "./DecorativeElements";

function GroupDecor({ icon, color }: { icon: GroupIcon; color: string }) {
  switch (icon) {
    case "balloon":
      return <HotAirBalloon className="w-[42%] animate-bob" color={color} stripe="#FFD65C" />;
    case "plane":
      return <Plane className="w-[62%] animate-bob" color={color} />;
    case "boat":
      return <Boat className="w-[48%] animate-bob" color="#FF8B7B" />;
    case "rainbow":
      return <Rainbow className="w-[64%]" />;
    case "star":
      return <Star className="w-[40%] animate-twinkle" color={color} />;
  }
}

export function GroupsSection() {
  const { t, lang } = useLang();

  return (
    <section id="groups" className="relative isolate overflow-x-clip bg-gradient-to-b from-sky-soft to-[#eaf7fc]">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <Cloud className="absolute left-[4%] top-[8%] w-24 md:w-36" variant={1} />
        <Cloud className="absolute right-[5%] top-[30%] hidden w-32 md:block" variant={0} />
        <Cloud className="absolute top-[62%] hidden w-28 animate-drift-slow opacity-80 lg:block" variant={2} style={{ animationDelay: "-20s" }} />
        <Sparkle className="absolute left-[28%] top-[14%] w-5 animate-twinkle" color="#FFD65C" />
        <Sparkle className="absolute right-[22%] top-[10%] w-4 animate-twinkle" color="#BBA4F5" style={{ animationDelay: "1.2s" }} />
      </div>

      <div className="screen mx-auto flex max-w-[1320px] flex-col justify-center px-4 py-12 sm:px-8 lg:py-8 xl:px-12">
        <SectionHeading eyebrow={t.stop(2)} title={t.groups.title} text={t.groups.text} flagColor="#87CEEB" />

        <div className="relative mt-8 lg:mt-[clamp(1.5rem,5vh,3.5rem)]">
          <DashedPath
            viewBox="0 0 1000 200"
            d="M0 120C100 40 160 40 200 90S320 170 400 110 520 30 600 90 720 170 800 110 920 40 1000 90"
            className="pointer-events-none absolute inset-x-0 top-[18%] hidden h-[45%] w-full lg:block"
            color="#2f8fbf"
            opacity={0.4}
          />
          <ul className="relative flex flex-wrap justify-center gap-x-2 gap-y-4 sm:gap-x-4 lg:flex-nowrap lg:gap-4">
            {groups.map((g, i) => (
              <motion.li
                key={g.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 140, damping: 16 }}
                className={`basis-[31%] sm:basis-[30%] lg:basis-0 lg:flex-1 ${i % 2 ? "lg:translate-y-10" : ""}`}
              >
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="group relative mx-auto flex max-w-[230px] flex-col items-center"
                >
                  {/* декоративный элемент группы */}
                  <div className="relative z-10 flex h-[clamp(52px,8vh,104px)] w-full items-end justify-center">
                    <GroupDecor icon={g.icon} color={g.color} />
                  </div>
                  {/* остров */}
                  <div className="relative -mt-2 w-full">
                    <Island className="w-full drop-shadow-[0_18px_16px_rgba(36,59,83,.18)] transition-transform duration-500 group-hover:rotate-[-2deg]" color={g.color} />
                    <div className="absolute inset-x-0 top-[12%] flex justify-center">
                      <span
                        key={lang}
                        className="whitespace-nowrap rounded-full bg-white px-2.5 py-1 font-display text-[clamp(0.8rem,0.7rem+0.5vw,1.2rem)] sm:px-4 sm:py-1.5 font-bold text-ink shadow-md"
                        style={{ boxShadow: `0 4px 0 0 ${g.color}` }}
                      >
                        {g.name[lang]}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      <Wave className="block h-10 w-full md:h-16" color="#FFF4CC" variant={2} />
    </section>
  );
}
