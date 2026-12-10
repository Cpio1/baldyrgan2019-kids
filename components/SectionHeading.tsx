"use client";

import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { Flag } from "./DecorativeElements";

type Props = {
  eyebrow?: string;
  title: string;
  text?: ReactNode;
  align?: "left" | "center";
  flagColor?: string;
  className?: string;
};

/** Заголовок секции: флажок-«остановка» + компактный заголовок. */
export function SectionHeading({ eyebrow, title, text, align = "center", flagColor = "#FF8B7B", className = "" }: Props) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && (
        <div className={`mb-2 flex items-center gap-1.5 ${center ? "justify-center" : ""}`}>
          <Flag className="h-6 w-5" color={flagColor} />
          <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink-soft shadow-sm ring-1 ring-ink/5">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="font-display text-balance text-[clamp(1.6rem,1.1rem+1.6vw,2.5rem)] font-bold leading-tight text-ink">{title}</h2>
      {text && <p className="mt-2 text-balance text-[clamp(0.95rem,0.9rem+0.25vw,1.1rem)] font-semibold text-ink-soft">{text}</p>}
    </Reveal>
  );
}
