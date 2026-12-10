"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import type { Lang } from "@/config/types";

const options: { value: Lang; label: string }[] = [
  { value: "kz", label: "KZ" },
  { value: "ru", label: "RU" },
];

export function LanguageSwitcher({ className = "", size = "md" }: { className?: string; size?: "md" | "lg" }) {
  const { lang, setLang, t } = useLang();
  const pad = size === "lg" ? "px-5 py-2.5 text-base" : "px-3 py-1.5 text-sm";
  return (
    <div role="group" aria-label={t.header.language} className={`relative inline-flex rounded-full bg-sky-soft p-1 ring-1 ring-sky/40 ${className}`}>
      {options.map((o) => {
        const active = o.value === lang;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => setLang(o.value)}
            aria-pressed={active}
            lang={o.value === "kz" ? "kk" : "ru"}
            className={`relative z-10 rounded-full font-extrabold transition-colors ${pad} ${active ? "text-ink" : "text-ink-soft hover:text-ink"}`}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill-${size}`}
                className="absolute inset-0 -z-10 rounded-full bg-sun shadow-sm"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
