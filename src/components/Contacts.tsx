"use client";

import { motion } from "framer-motion";
import { Clock3, MapPin, Navigation, Phone } from "lucide-react";
import { site, twoGisSearchUrl } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { Img } from "./decor/Img";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { Nebula, Sparkle, Star, StarField } from "./decor/Shapes";
import { Heading, Section, reveal } from "./Section";

const STARS = [
  { x: "4%", y: "14%", s: 12, c: "#FFD66B", d: 0.5 },
  { x: "52%", y: "6%", s: 10, c: "#A5D8FF", d: 1.5, kind: "sparkle" as const },
  { x: "96%", y: "40%", s: 12, c: "#FFB9D9", d: 0.2 },
  { x: "6%", y: "86%", s: 6, c: "#7954D1", d: 1.1, kind: "dot" as const },
];

function MapCard() {
  const { t } = useLang();
  const searchUrl = twoGisSearchUrl();
  const embed: string = site.twoGis.embedUrl;

  if (embed) {
    return (
      <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_60px_-36px_#30234f99]">
        <iframe
          src={embed}
          title={t.contacts.mapTitle}
          loading="lazy"
          className="block h-[clamp(260px,calc(100svh-var(--header-h)-260px),460px)] w-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a href={searchUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary absolute bottom-3 right-3 !min-h-11">
          <Navigation className="h-4 w-4" />
          {t.contacts.mapOpen}
        </a>
      </div>
    );
  }

  // Точные координаты не подтверждены — показываем иллюстрированную карточку без маркера на реальной карте
  return (
    <a
      href={searchUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block h-[clamp(240px,calc(100svh-var(--header-h)-340px),440px)] overflow-hidden rounded-[2rem_3rem_2rem_3rem] shadow-[0_30px_60px_-36px_#30234f99]"
      aria-label={`${t.contacts.mapOpen}: ${t.org.address}`}
    >
      <div
        className="decor absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(#ffffff 0 0) 0 38%/100% 14px no-repeat, linear-gradient(90deg, #ffffff 0 0) 62% 0/14px 100% no-repeat, linear-gradient(#ffffffcc 0 0) 0 78%/100% 8px no-repeat, linear-gradient(90deg, #ffffffcc 0 0) 22% 0/8px 100% no-repeat, linear-gradient(90deg, #ffffffcc 0 0) 86% 0/8px 100% no-repeat, radial-gradient(circle at 80% 18%, #C9F2DA 0 14%, transparent 15%), radial-gradient(circle at 12% 60%, #C9F2DA 0 11%, transparent 12%), #EAF4FF",
        }}
      />
      <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="decor absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M-10 240 C 80 200, 120 270, 210 230 S 340 170, 420 210" fill="none" stroke="#A5D8FF" strokeWidth="16" strokeLinecap="round" />
      </svg>
      <div className="decor absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <span className="absolute left-1/2 top-[78%] h-6 w-16 -translate-x-1/2 rounded-[50%] bg-violet/25 animate-ping-soft" />
        <Img src="/images/decorations/round-pushpin.png" width={256} height={256} className="relative h-16 w-16 animate-bob sm:h-20 sm:w-20" />
      </div>
      <div className="decor absolute right-4 top-4 w-14 animate-drift" aria-hidden="true">
        <Img src="/images/decorations/flying-saucer.png" width={256} height={256} className="h-auto w-full" />
      </div>
      <div className="absolute inset-x-3 bottom-3 flex flex-col gap-2 rounded-[1.5rem] bg-white/95 p-3 shadow-lg backdrop-blur sm:flex-row sm:items-center sm:p-4">
        <span className="flex min-w-0 flex-1 items-start gap-2">
          <Img src="/images/decorations/globe-showing-asia-australia.png" width={256} height={256} className="h-8 w-8 shrink-0" />
          <span className="min-w-0">
            <span className="block text-sm font-black text-ink">{t.contacts.mapTitle}</span>
            <span className="block text-xs font-semibold text-ink-soft">{t.contacts.mapNote}</span>
          </span>
        </span>
        <span className="btn btn-primary !min-h-11 !py-2 text-sm transition group-hover:bg-violet-600">
          <Navigation className="h-4 w-4" />
          {t.contacts.mapOpen}
        </span>
      </div>
    </a>
  );
}

export function Contacts() {
  const { t } = useLang();

  const rows = [
    { icon: MapPin, label: t.contacts.address, value: <span>{t.org.address}</span>, color: "#FFB9D9", wide: true },
    {
      icon: Phone,
      label: t.contacts.phone,
      value: (
        <a href={`tel:${site.phone.tel}`} className="whitespace-nowrap underline decoration-violet/30 decoration-2 underline-offset-4 hover:text-violet">
          {site.phone.display}
        </a>
      ),
      color: "#A5D8FF",
    },
    {
      icon: InstagramIcon,
      label: t.contacts.instagram,
      value: (
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="break-all underline decoration-violet/30 decoration-2 underline-offset-4 hover:text-violet">
          {site.instagram.handle}
        </a>
      ),
      color: "#E8DDFF",
    },
    {
      icon: Clock3,
      label: t.contacts.hours,
      value: (
        <span className="flex flex-wrap gap-x-3">
          <span>
            {t.contacts.weekdays}: <b className="font-black text-ink">{site.hours.open}–{site.hours.close}</b>
          </span>
          <span className="text-ink-soft">
            {t.contacts.weekend}: {t.contacts.dayOff}
          </span>
        </span>
      ),
      color: "#FFD66B",
      wide: true,
    },
  ];

  const buttons = [
    { href: site.whatsapp.url, label: t.contacts.btnWhatsapp, icon: WhatsAppIcon, cls: "btn-wa", ext: true },
    { href: site.instagram.url, label: t.contacts.btnInstagram, icon: InstagramIcon, cls: "text-white bg-[linear-gradient(135deg,#F58529,#DD2A7B_50%,#8134AF)] shadow-[0_10px_24px_-12px_#DD2A7B]", ext: true },
    { href: `tel:${site.phone.tel}`, label: t.contacts.btnCall, icon: Phone, cls: "btn-primary", ext: false },
    { href: twoGisSearchUrl(), label: t.contacts.btnRoute, icon: Navigation, cls: "btn-soft", ext: true },
  ];

  return (
    <Section id="contacts" bg="#FFFFFF" nextBg="#F3EDFF" wave={0}>
      <StarField stars={STARS} />
      <Nebula className="-right-24 top-10 h-80 w-80" color="#FFB9D9" style={{ opacity: 0.25 }} />

      <div className="container-x grid items-center gap-6 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div>
          <Heading id="contacts" eyebrow={t.contacts.eyebrow} title={t.contacts.title} />
          <p className="mt-2 text-center font-extrabold text-violet lg:text-left">{t.org.name}</p>

          <motion.ul
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-4 grid gap-2 sm:grid-cols-2"
          >
            {rows.map((r, i) => {
              const Icon = r.icon;
              return (
                <li key={i} className={`flex items-center gap-3 rounded-[1.25rem] bg-cloud/80 px-3 py-2.5 ${r.wide ? "sm:col-span-2" : ""}`}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink" style={{ background: r.color }}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 text-[0.95rem] font-bold leading-snug text-ink">
                    <span className="block text-xs font-extrabold uppercase tracking-wider text-ink-soft">{r.label}</span>
                    {r.value}
                  </span>
                </li>
              );
            })}
          </motion.ul>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
            {buttons.map((b, i) => {
              const Icon = b.icon;
              return (
                <a
                  key={i}
                  href={b.href}
                  {...(b.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`btn ${b.cls} !px-3 !text-[0.92rem] sm:!text-base`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="truncate">{b.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="relative"
        >
          <div className="decor absolute -left-6 -top-8 z-10 w-16 animate-float sm:w-20" aria-hidden="true">
            <Img src="/images/decorations/comet.png" width={256} height={256} className="h-auto w-full" />
          </div>
          <Star className="decor absolute -right-2 -top-3 z-10 h-7 w-7 animate-twinkle" />
          <Sparkle className="decor absolute -bottom-3 left-10 z-10 h-5 w-5 animate-twinkle" color="#7954D1" />
          <MapCard />
        </motion.div>
      </div>
    </Section>
  );
}
