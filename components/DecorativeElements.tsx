/**
 * Векторные мультяшные декорации «Мира приключений».
 * Всё нарисовано на SVG — без растровых и сгенерированных изображений.
 */
import type { CSSProperties, SVGProps } from "react";

type DecoProps = { className?: string; style?: CSSProperties };
type Colored = DecoProps & { color?: string };

const hidden = { "aria-hidden": true, focusable: false } as const;

/* ---------- Облака ---------- */
const cloudPaths = [
  "M26 58c-12 0-20-8-20-18 0-9 7-17 17-17 3-12 14-20 27-20 12 0 22 7 26 17 3-1 6-2 9-2 12 0 21 9 21 20 0 11-9 20-21 20H26z",
  "M18 54c-9 0-14-6-14-13s6-13 13-13c1-9 9-16 18-16 6 0 11 3 14 7 4-8 12-13 21-13 13 0 24 10 24 23v1c8 1 14 7 14 14 0 6-5 10-11 10H18z",
  "M22 52c-10 0-17-6-17-14s7-14 16-14c2 0 3 0 5 1 3-10 12-17 23-17 9 0 17 5 21 13 2-1 5-2 8-2 10 0 18 7 19 17 7 1 12 6 12 12 0 3-3 4-6 4H22z",
];

export function Cloud({ className, style, variant = 0, color = "#ffffff" }: Colored & { variant?: 0 | 1 | 2 }) {
  return (
    <svg viewBox="0 0 120 64" className={className} style={style} {...hidden}>
      <path d={cloudPaths[variant]} fill={color} />
      <path d={cloudPaths[variant]} fill="none" stroke="rgba(135,206,235,.35)" strokeWidth="2" />
    </svg>
  );
}

/* ---------- Воздушный шар ---------- */
export function Balloon({ className, style, color = "#FF8B7B" }: Colored) {
  return (
    <svg viewBox="0 0 60 120" className={className} style={style} {...hidden}>
      <path d="M30 70c-2 12 6 18 0 30s4 16 0 20" fill="none" stroke="#243B53" strokeOpacity=".35" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M30 4C14 4 4 17 4 32c0 18 15 32 26 38 11-6 26-20 26-38C56 17 46 4 30 4z" fill={color} />
      <path d="M26 69l-4 6h16l-4-6z" fill={color} />
      <ellipse cx="19" cy="24" rx="5" ry="9" fill="#fff" opacity=".45" transform="rotate(20 19 24)" />
    </svg>
  );
}

/* ---------- Воздушный шар с корзиной (монгольфьер) ---------- */
export function HotAirBalloon({ className, style, color = "#FF8B7B", stripe = "#FFD65C" }: Colored & { stripe?: string }) {
  return (
    <svg viewBox="0 0 80 110" className={className} style={style} {...hidden}>
      <path d="M40 4C19 4 6 20 6 38c0 17 15 30 24 40h20c9-10 24-23 24-40C74 20 61 4 40 4z" fill={color} />
      <path d="M40 4c-9 0-15 16-15 34 0 17 3 30 5 40h20c2-10 5-23 5-40C55 20 49 4 40 4z" fill={stripe} />
      <path d="M40 4c-3 0-5 16-5 34 0 17 1 30 2 40h6c1-10 2-23 2-40 0-18-2-34-5-34z" fill={color} />
      <path d="M31 78l2 14M49 78l-2 14" stroke="#7a5a3a" strokeWidth="1.6" />
      <rect x="30" y="91" width="20" height="14" rx="3" fill="#C98D5A" />
      <path d="M30 96h20" stroke="#a9733f" strokeWidth="1.4" />
      <ellipse cx="24" cy="26" rx="5" ry="10" fill="#fff" opacity=".35" transform="rotate(18 24 26)" />
    </svg>
  );
}

/* ---------- Самолётик ---------- */
export function Plane({ className, style, color = "#FF8B7B" }: Colored) {
  return (
    <svg viewBox="0 0 120 70" className={className} style={style} {...hidden}>
      <path d="M14 30l-8-16h10l12 12z" fill="#FFD65C" />
      <path d="M22 26c10-6 50-10 70-6 12 3 18 9 18 14s-6 10-18 12c-22 4-60 0-70-6-6-4-6-10 0-14z" fill={color} />
      <path d="M48 36l-14 26h12l26-24z" fill="#87CEEB" />
      <path d="M50 28L40 10h10l18 16z" fill="#87CEEB" />
      <circle cx="84" cy="30" r="6" fill="#fff" />
      <circle cx="70" cy="31" r="4.5" fill="#fff" />
      <circle cx="58" cy="32" r="4" fill="#fff" />
      <rect x="108" y="22" width="4" height="22" rx="2" fill="#243B53" opacity=".55" />
      <ellipse cx="111" cy="33" rx="3" ry="13" fill="#243B53" opacity=".18" />
    </svg>
  );
}

/* ---------- Бумажный самолётик (маленький) ---------- */
export function PaperPlane({ className, style, color = "#ffffff" }: Colored) {
  return (
    <svg viewBox="0 0 48 40" className={className} style={style} {...hidden}>
      <path d="M2 18L46 2 34 38 22 26z" fill={color} stroke="#243B53" strokeOpacity=".4" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M46 2L22 26l-2 12 8-9" fill="#87CEEB" stroke="#243B53" strokeOpacity=".4" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- Звёздочка ---------- */
export function Star({ className, style, color = "#FFD65C" }: Colored) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} {...hidden}>
      <path
        d="M20 3l5 10.5 11.5 1.6-8.3 8 2 11.4L20 29l-10.2 5.5 2-11.4-8.3-8L15 13.5z"
        fill={color}
        stroke={color}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="17" r="2" fill="#fff" opacity=".6" />
    </svg>
  );
}

/* ---------- Искорка ---------- */
export function Sparkle({ className, style, color = "#ffffff" }: Colored) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} {...hidden}>
      <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill={color} />
    </svg>
  );
}

/* ---------- Радуга ---------- */
export function Rainbow({ className, style }: DecoProps) {
  const colors = ["#FF8B7B", "#FFD65C", "#A8E6CF", "#87CEEB", "#BBA4F5"];
  return (
    <svg viewBox="0 0 120 66" className={className} style={style} {...hidden}>
      {colors.map((c, i) => (
        <path key={c} d={`M${10 + i * 8} 62a${50 - i * 8} ${50 - i * 8} 0 0 1 ${100 - i * 16} 0`} fill="none" stroke={c} strokeWidth="8" strokeLinecap="round" />
      ))}
      <ellipse cx="14" cy="60" rx="14" ry="7" fill="#fff" />
      <ellipse cx="106" cy="60" rx="14" ry="7" fill="#fff" />
    </svg>
  );
}

/* ---------- Сказочные горы ---------- */
export function Mountains({ className, style }: DecoProps) {
  return (
    <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className={className} style={style} {...hidden}>
      <path d="M0 150L120 70l90 60 150-110 130 100 110-70 140 90 120-80 160 110 140-90 120 70 160-80v220H0z" fill="#BBA4F5" opacity=".55" />
      <path d="M360 20l-38 28 18 6 20-12 22 14 14-8z" fill="#fff" opacity=".9" />
      <path d="M1040 60l-30 22 14 4 16-10 18 12 12-8z" fill="#fff" opacity=".9" />
      <path d="M0 170l160-70 130 80 170-100 150 110 160-90 170 100 160-70 170 80 170-60v240H0z" fill="#A8E6CF" />
      <path d="M0 200c120-30 260-30 380-6s260 26 400-4 300-28 420-2 200 18 240 10v42H0z" fill="#7fd3b1" />
    </svg>
  );
}

/* ---------- Компас ---------- */
export function Compass({ className, style }: DecoProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} style={style} {...hidden}>
      <circle cx="32" cy="32" r="29" fill="#FFFDF5" stroke="#FFD65C" strokeWidth="5" />
      <circle cx="32" cy="32" r="21" fill="none" stroke="#243B53" strokeOpacity=".15" strokeDasharray="3 4" strokeWidth="2" />
      <path d="M32 10l6 22h-12z" fill="#FF8B7B" />
      <path d="M32 54l-6-22h12z" fill="#87CEEB" />
      <circle cx="32" cy="32" r="4" fill="#243B53" />
      <text x="32" y="9" textAnchor="middle" fontSize="7" fontWeight="800" fill="#243B53">N</text>
    </svg>
  );
}

/* ---------- Флажок ---------- */
export function Flag({ className, style, color = "#FF8B7B" }: Colored) {
  return (
    <svg viewBox="0 0 40 56" className={className} style={style} {...hidden}>
      <rect x="6" y="4" width="3.5" height="50" rx="1.7" fill="#243B53" opacity=".7" />
      <path d="M9.5 6c8-4 14 4 26 0v18c-12 4-18-4-26 0z" fill={color} />
      <circle cx="7.7" cy="4" r="3.5" fill="#FFD65C" />
    </svg>
  );
}

/* ---------- Гирлянда флажков ---------- */
export function Bunting({ className, style }: DecoProps) {
  const colors = ["#FF8B7B", "#FFD65C", "#A8E6CF", "#87CEEB", "#BBA4F5", "#FF8B7B", "#FFD65C"];
  return (
    <svg viewBox="0 0 280 50" className={className} style={style} {...hidden}>
      <path d="M2 6c90 26 186 26 276 0" fill="none" stroke="#243B53" strokeOpacity=".35" strokeWidth="1.6" />
      {colors.map((c, i) => {
        const x = 14 + i * 38;
        const y = 6 + Math.sin((i / (colors.length - 1)) * Math.PI) * 18;
        return <path key={i} d={`M${x} ${y}l20 1-9 22z`} fill={c} />;
      })}
    </svg>
  );
}

/* ---------- Кораблик ---------- */
export function Boat({ className, style, color = "#FF8B7B" }: Colored) {
  return (
    <svg viewBox="0 0 80 70" className={className} style={style} {...hidden}>
      <rect x="38" y="6" width="3" height="44" rx="1.5" fill="#243B53" opacity=".6" />
      <path d="M41 8c14 8 22 22 24 38H41z" fill="#FFFDF5" stroke="#87CEEB" strokeWidth="2" />
      <path d="M37 14c-10 8-16 18-18 32h18z" fill="#FFD65C" />
      <path d="M41 4l12 4-12 4z" fill={color} />
      <path d="M6 50h68l-10 14H18z" fill={color} />
      <circle cx="28" cy="56" r="2.5" fill="#fff" />
      <circle cx="40" cy="56" r="2.5" fill="#fff" />
      <circle cx="52" cy="56" r="2.5" fill="#fff" />
    </svg>
  );
}

/* ---------- Плавающий остров ---------- */
export function Island({ className, style, color = "#A8E6CF" }: Colored) {
  return (
    <svg viewBox="0 0 200 120" className={className} style={style} {...hidden}>
      <path d="M18 40c0-10 34-16 82-16s82 6 82 16c0 8-12 14-28 18l-18 40c-6 12-20 20-36 20s-30-8-36-20L46 58C30 54 18 48 18 40z" fill="#E8B98A" />
      <path d="M46 58l18 40c6 12 20 20 36 20s30-8 36-20l18-40c-20 5-40 7-54 7s-34-2-54-7z" fill="#C98D5A" />
      <path d="M78 72l6 18M110 76l-4 20M96 96l2 14" stroke="#a9733f" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="100" cy="38" rx="84" ry="18" fill={color} />
      <path d="M16 40c8 8 40 14 84 14s76-6 84-14" fill="none" stroke="#243B53" strokeOpacity=".08" strokeWidth="6" />
      <circle cx="40" cy="30" r="9" fill="#7fd3b1" />
      <circle cx="52" cy="26" r="7" fill="#8fdcbc" />
      <circle cx="160" cy="30" r="8" fill="#7fd3b1" />
      <circle cx="70" cy="38" r="2.5" fill="#FF8B7B" />
      <circle cx="136" cy="34" r="2.5" fill="#FFD65C" />
      <circle cx="120" cy="44" r="2.5" fill="#BBA4F5" />
    </svg>
  );
}

/* ---------- Анимированная пунктирная траектория ---------- */
export function DashedPath({
  d,
  viewBox,
  className,
  style,
  color = "#243B53",
  opacity = 0.35,
  animated = true,
  ...rest
}: DecoProps & { d: string; viewBox: string; color?: string; opacity?: number; animated?: boolean } & Omit<SVGProps<SVGSVGElement>, "viewBox" | "color" | "opacity">) {
  return (
    <svg viewBox={viewBox} className={className} style={style} fill="none" preserveAspectRatio="none" {...hidden} {...rest}>
      <path
        d={d}
        stroke={color}
        strokeOpacity={opacity}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 12"
        vectorEffect="non-scaling-stroke"
        className={animated ? "animate-dash motion-desktop" : undefined}
      />
    </svg>
  );
}

/* ---------- Волнообразная граница секции ---------- */
export function Wave({ className, color = "#FFFDF5", flip = false, variant = 0 }: { className?: string; color?: string; flip?: boolean; variant?: 0 | 1 | 2 }) {
  const paths = [
    "M0 40c160 40 320-30 480 0s320 40 480 0 320-40 480 0v60H0z",
    "M0 60c120-50 300-50 440-10s300 40 480-10 360-40 520 10v50H0z",
    "M0 30c200 50 360 50 560 10s360-50 560 0 240 30 320 20v60H0z",
  ];
  return (
    <svg
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className={className}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
      {...hidden}
    >
      <path d={paths[variant]} fill={color} />
    </svg>
  );
}

/* ---------- Солнышко ---------- */
export function Sun({ className, style }: DecoProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} {...hidden}>
      <g className="origin-center animate-spin-slow motion-desktop" style={{ transformBox: "fill-box" }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x="47" y="2" width="6" height="16" rx="3" fill="#FFD65C" transform={`rotate(${i * 30} 50 50)`} />
        ))}
      </g>
      <circle cx="50" cy="50" r="26" fill="#FFD65C" />
      <circle cx="50" cy="50" r="26" fill="none" stroke="#ffc53a" strokeWidth="3" />
      <circle cx="41" cy="47" r="3" fill="#243B53" />
      <circle cx="59" cy="47" r="3" fill="#243B53" />
      <path d="M42 57c4 5 12 5 16 0" stroke="#243B53" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="35" cy="55" r="4" fill="#FF8B7B" opacity=".5" />
      <circle cx="65" cy="55" r="4" fill="#FF8B7B" opacity=".5" />
    </svg>
  );
}

/* ---------- Карта (свёрток) ---------- */
export function MapScroll({ className, style }: DecoProps) {
  return (
    <svg viewBox="0 0 90 70" className={className} style={style} {...hidden}>
      <path d="M6 10l24-6 30 6 24-6v56l-24 6-30-6-24 6z" fill="#FFF4CC" stroke="#e6c46a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M30 4v56M60 10v56" stroke="#e6c46a" strokeWidth="2" />
      <path d="M14 46c10-4 14-18 26-14s18-12 30-16" fill="none" stroke="#FF8B7B" strokeWidth="2.5" strokeDasharray="3 4" strokeLinecap="round" />
      <path d="M66 12l6 6m0-6l-6 6" stroke="#d9503e" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="14" cy="46" r="3" fill="#87CEEB" />
    </svg>
  );
}

/* ---------- Ягодка / фрукт (простой SVG) ---------- */
export function Berry({ className, style, color = "#FF8B7B" }: Colored) {
  return (
    <svg viewBox="0 0 30 34" className={className} style={style} {...hidden}>
      <path d="M15 8c8 0 13 6 13 13 0 7-6 12-13 12S2 28 2 21C2 14 7 8 15 8z" fill={color} />
      <path d="M15 9c-1-4 1-7 5-8-1 3-2 5-5 8z" fill="#2e9a72" />
      <circle cx="10" cy="17" r="2.4" fill="#fff" opacity=".55" />
    </svg>
  );
}
