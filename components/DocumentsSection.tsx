"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, FileText, Info, Lock } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { documentsUrl } from "@/config/documents";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { Cloud, Compass, PaperPlane, Sparkle, Star, Wave } from "./DecorativeElements";

/** Папка путешественника — CSS/SVG-иллюстрация (без реальных документов). */
function TravelFolder({ label }: { label: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[440px]" aria-hidden>
      {/* задняя стенка папки */}
      <div className="absolute inset-x-0 bottom-0 top-[10%] rounded-[28px] bg-[#f4b860]" />
      <div className="absolute left-0 top-[3%] h-[14%] w-[42%] rounded-t-[22px] bg-[#f4b860]" />
      {/* листы */}
      {[
        { rot: -9, x: "10%", color: "#ffffff", delay: 0 },
        { rot: 4, x: "30%", color: "#DFF3FB", delay: 0.15 },
        { rot: -2, x: "50%", color: "#FFF4CC", delay: 0.3 },
      ].map((p, i) => (
        <motion.div
          key={i}
          className="absolute top-[4%] h-[62%] w-[42%] rounded-2xl p-3 shadow-md"
          style={{ left: p.x, backgroundColor: p.color, rotate: p.rot }}
          initial={reduce ? false : { y: 40 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: p.delay, type: "spring", stiffness: 120, damping: 14 }}
          whileHover={{ y: -12 }}
        >
          <FileText className="h-6 w-6 text-sky-deep" />
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-4/5 rounded-full bg-ink/15" />
            <div className="h-1.5 w-3/5 rounded-full bg-ink/15" />
            <div className="h-1.5 w-2/3 rounded-full bg-ink/15" />
          </div>
        </motion.div>
      ))}
      {/* передняя стенка */}
      <div className="absolute inset-x-0 bottom-0 h-[62%] rounded-[24px_24px_28px_28px] bg-[#ffcb73] shadow-[0_20px_40px_-20px_rgba(36,59,83,.5)]">
        <div className="absolute inset-x-[8%] top-[14%] border-t-[3px] border-dashed border-[#e09a3a]/60" />
        <span className="absolute left-1/2 top-[34%] -translate-x-1/2 whitespace-nowrap rounded-full bg-white/90 px-4 py-1.5 font-display text-sm font-bold text-ink shadow-sm">
          {label}
        </span>
        {/* наклейки */}
        <Star className="absolute bottom-[12%] left-[8%] w-10 rotate-12" color="#FF8B7B" />
        <Compass className="absolute bottom-[10%] right-[8%] w-14 -rotate-12" />
        <span className="absolute bottom-[14%] left-[30%] flex h-10 w-16 rotate-[-6deg] items-center justify-center rounded-lg border-2 border-dashed border-lilac-deep/60 font-display text-xs font-bold text-lilac-deep">
          2019
        </span>
        <PaperPlane className="absolute bottom-[14%] right-[32%] w-10" color="#BBA4F5" />
      </div>
    </div>
  );
}

export function DocumentsSection() {
  const { t } = useLang();
  const hasLink = documentsUrl.trim().length > 0;

  return (
    <section id="documents" className="relative isolate overflow-x-clip bg-gradient-to-b from-mint-soft to-[#f2fbf7]">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <Cloud className="absolute left-[6%] top-[10%] w-24 md:w-32" variant={2} />
        <Cloud className="absolute bottom-[16%] right-[4%] hidden w-36 md:block" variant={0} />
        <Star className="absolute right-[18%] top-[14%] w-6 animate-twinkle" />
        <Sparkle className="absolute left-[42%] bottom-[10%] w-5 animate-twinkle" color="#BBA4F5" />
      </div>

      <div className="mx-auto grid max-w-[1180px] items-center gap-8 px-5 py-14 sm:px-8 md:grid-cols-[1fr_1fr] md:py-16 lg:min-h-[min(640px,calc(100svh-var(--header-h)))] xl:px-12">
        <Reveal className="order-2 md:order-1">
          <TravelFolder label={t.documents.folder} />
        </Reveal>

        <div className="order-1 md:order-2">
          <SectionHeading eyebrow={t.stop(6)} title={t.documents.title} text={t.documents.text} align="left" flagColor="#A8E6CF" className="max-md:mx-auto max-md:text-center [&>div]:max-md:justify-center" />
          <Reveal delay={0.15} className="mt-6 flex flex-col items-center gap-3 md:items-start">
            {hasLink ? (
              <a
                href={documentsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-mint-deep px-6 py-3 text-base font-extrabold text-white shadow-[0_6px_0_-1px_#1f7556] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none"
              >
                {t.documents.button}
                <ExternalLink className="h-5 w-5" aria-hidden />
              </a>
            ) : (
              <>
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  aria-describedby="documents-pending"
                  className="inline-flex min-h-12 cursor-not-allowed items-center gap-2 rounded-full bg-ink/10 px-6 py-3 text-base font-extrabold text-ink/50"
                >
                  <Lock className="h-5 w-5" aria-hidden />
                  {t.documents.button}
                </button>
                <p id="documents-pending" className="flex max-w-sm items-start gap-2 rounded-2xl bg-white/80 px-4 py-3 text-sm font-semibold text-ink-soft ring-1 ring-ink/5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-mint-deep" aria-hidden />
                  {t.documents.pending}
                </p>
              </>
            )}
          </Reveal>
        </div>
      </div>

      <Wave className="block h-10 w-full md:h-16" color="#FFF1EC" variant={0} />
    </section>
  );
}
