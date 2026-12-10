"use client";

import { media } from "@/config/gallery";
import { asset } from "@/lib/asset";

/** Логотип: файл из public/images/logo/ (если есть) или нарисованная эмблема-воздушный шар. */
export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  if (media.logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset(media.logo)} alt="" className={`${className} rounded-full object-contain`} />;
  }
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="#DFF3FB" />
      <path d="M8 34c6-3 10 2 16-1s10-4 16 0v8H8z" fill="#A8E6CF" />
      <path d="M24 7c-7 0-11 5-11 11 0 7 6 12 11 15 5-3 11-8 11-15 0-6-4-11-11-11z" fill="#FF8B7B" />
      <path d="M24 7c-3 0-5 5-5 11 0 7 2 12 5 15 3-3 5-8 5-15 0-6-2-11-5-11z" fill="#FFD65C" />
      <path d="M20 33h8l-1 4h-6z" fill="#C98D5A" />
      <circle cx="37" cy="12" r="2" fill="#FFD65C" />
      <circle cx="11" cy="16" r="1.5" fill="#BBA4F5" />
    </svg>
  );
}
