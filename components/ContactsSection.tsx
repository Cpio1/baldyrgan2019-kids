"use client";

import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { mapEmbedUrl, site, twoGisUrl } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import { Balloon, Bunting, Cloud, Flag, Sparkle, Star } from "./DecorativeElements";

export function ContactsSection() {
  const { t, lang } = useLang();

  const rows = [
    { icon: MapPin, color: "#FF8B7B", label: t.contacts.address, content: <span>{site.address[lang]}</span> },
    {
      icon: Phone,
      color: "#87CEEB",
      label: t.contacts.phones,
      content: (
        <span className="flex flex-col">
          {site.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`} className="w-fit whitespace-nowrap hover:text-coral-deep hover:underline">
              {p.display}
            </a>
          ))}
        </span>
      ),
    },
    { icon: Clock, color: "#FFD65C", label: t.contacts.hours, content: <span>{site.hours}</span> },
    {
      icon: InstagramIcon,
      color: "#BBA4F5",
      label: t.contacts.instagram,
      content: (
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-coral-deep hover:underline">
          {site.instagram.handle}
        </a>
      ),
    },
  ];

  const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-[0.95rem] font-extrabold transition-transform hover:-translate-y-0.5 active:translate-y-0.5";

  return (
    <section id="contacts" className="relative isolate overflow-x-clip bg-gradient-to-b from-[#FFF1EC] via-[#fdf2f6] to-lilac-soft">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <Bunting className="absolute left-[2%] top-0 w-[min(300px,45vw)] opacity-90 max-md:hidden" />
        <Bunting className="absolute right-[2%] top-0 hidden w-[300px] -scale-x-100 opacity-90 lg:block" />
        <Cloud className="absolute left-[3%] top-[30%] hidden w-28 md:block" variant={0} />
        <Balloon className="absolute right-[3%] top-[12%] w-10 animate-float md:w-12" color="#A8E6CF" />
        <Star className="absolute bottom-[10%] left-[45%] w-6 animate-twinkle" />
        <Sparkle className="absolute left-[8%] bottom-[16%] w-5 animate-twinkle" color="#FF8B7B" />
      </div>

      <div className="screen mx-auto flex max-w-[1280px] flex-col justify-center px-4 py-12 sm:px-8 lg:py-5 xl:px-12">
        <SectionHeading eyebrow={t.contacts.eyebrow} title={t.contacts.title} flagColor="#FFD65C" />

        <div className="mt-7 grid items-stretch gap-6 lg:mt-[clamp(1rem,3vh,2.25rem)] lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
          {/* Контакты */}
          <Reveal className="relative rounded-[32px_44px_32px_44px] bg-white p-5 shadow-[0_20px_44px_-28px_rgba(36,59,83,.55)] ring-1 ring-ink/5 sm:p-6 xl:p-7">
            <Flag className="absolute -top-7 right-8 w-9" color="#FF8B7B" />
            <h3 className="pr-10 font-display text-lg font-bold leading-snug text-ink sm:text-xl">{site.fullName[lang]}</h3>

            <dl className="mt-3 space-y-2.5">
              {rows.map((r) => {
                const Icon = r.icon;
                return (
                  <div key={r.label} className="flex items-start gap-3">
                    <dt className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl" style={{ backgroundColor: r.color }}>
                      <Icon className="h-5 w-5 text-ink" aria-hidden />
                      <span className="sr-only">{r.label}</span>
                    </dt>
                    <dd className="min-w-0 pt-0.5 text-[0.98rem] font-bold leading-snug text-ink">
                      <span className="block text-xs font-extrabold uppercase tracking-wide text-ink-soft">{r.label}</span>
                      {r.content}
                    </dd>
                  </div>
                );
              })}
            </dl>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a href={site.phones[0].whatsapp} target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#1fa855] text-white shadow-[0_5px_0_-1px_#147a3c]`}>
                <WhatsAppIcon className="h-5 w-5" />
                {t.contacts.whatsapp}
              </a>
              <a href={`tel:${site.phones[0].tel}`} className={`${btn} bg-coral-deep text-white shadow-[0_5px_0_-1px_#b23d2e]`}>
                <Phone className="h-5 w-5" aria-hidden />
                {t.contacts.call}
              </a>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} bg-gradient-to-r from-[#f58529] via-[#d62976] to-[#4f5bd5] text-white shadow-[0_5px_0_-1px_#7a2d8f]`}
              >
                <InstagramIcon className="h-5 w-5" />
                {t.contacts.instagram}
              </a>
              <a href={twoGisUrl} target="_blank" rel="noopener noreferrer" className={`${btn} bg-sun text-ink shadow-[0_5px_0_-1px_#e0b53a]`}>
                <Navigation className="h-5 w-5" aria-hidden />
                {t.contacts.twoGis}
              </a>
            </div>
          </Reveal>

          {/* Карта */}
          <Reveal delay={0.1} className="relative flex flex-col">
            <div className="relative h-[320px] overflow-hidden rounded-[44px_32px_44px_32px] border-[6px] border-white bg-sky-soft shadow-[0_20px_44px_-28px_rgba(36,59,83,.55)] sm:h-[380px] lg:h-auto lg:min-h-[340px] lg:flex-1">
              <iframe
                key={lang}
                title={t.contacts.mapTitle}
                src={mapEmbedUrl(lang)}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <span className="absolute -left-3 -top-4 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-coral text-white shadow-lg" aria-hidden>
              <MapPin className="h-6 w-6" />
            </span>
            <p className="mt-2 text-center text-xs font-semibold text-ink-soft/80">{t.contacts.mapNote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
