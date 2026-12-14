"use client";

import { motion } from "framer-motion";
import { Clock3, Languages } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { Deco, Img } from "./decor/Img";
import { Blob, CssPlanet, Nebula, Star, StarField } from "./decor/Shapes";
import { Heading, Section, inView } from "./Section";

const VALUES = [
  { img: "/images/decorations/growing-heart.webp", bg: "#FFE3F0", accent: "#FFB9D9", clip: "clip-heart", radius: "2.2rem 0.8rem 2.2rem 0.8rem" },
  { img: "/images/decorations/seedling.webp", bg: "#E3F7EE", accent: "#8EDDB2", clip: "clip-leaf", radius: "0.8rem 2.2rem 0.8rem 2.2rem" },
  { img: "/images/decorations/shield.webp", bg: "#E4F2FF", accent: "#A5D8FF", clip: "clip-cloud", radius: "2.2rem 2.2rem 2.2rem 0.8rem" },
  { img: "/images/decorations/artist-palette.webp", bg: "#FFF4D6", accent: "#FFD66B", clip: "clip-flower", radius: "2.2rem 0.8rem 2.2rem 2.2rem" },
];

const STARS = [
  { x: "6%", y: "12%", s: 12, c: "#FFD66B", d: 0.2 },
  { x: "48%", y: "6%", s: 8, c: "#A5D8FF", d: 1.2, kind: "sparkle" as const },
  { x: "94%", y: "16%", s: 14, c: "#FFB9D9", d: 0.7 },
  { x: "88%", y: "70%", s: 6, c: "#7954D1", d: 1.6, kind: "dot" as const },
  { x: "3%", y: "78%", s: 6, c: "#FFD66B", d: 2.1, kind: "dot" as const },
];

export function About() {
  const { t } = useLang();
  const factIcons = [Clock3, Languages];

  return (
    <Section id="about" bg="#FFFFFF" nextBg="#EEF6FF" wave={1}>
      <StarField stars={STARS} />
      <Nebula className="-left-20 bottom-10 h-64 w-64" color="#E8DDFF" />
      <Blob kind="cloud" fill="#EEF6FF" className="absolute right-[2%] top-[6%] -z-10 w-24 animate-drift sm:w-32" />
      <Blob kind="cloud" fill="#F3EDFF" className="absolute bottom-[12%] left-[38%] -z-10 hidden w-20 animate-float-slow lg:block" />
      <Blob kind="leaf" fill="#B8F0D9" className="absolute left-[3%] top-[8%] -z-10 w-6 rotate-12 opacity-70 sm:w-8" />

      <div className="container-x grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        {/* Композиция: планета + космонавт */}
        <motion.div
          {...inView(0.3)}
          className="decor relative mx-auto aspect-square w-full order-2 max-w-[min(52vw,26svh,240px)] sm:max-w-[min(300px,32svh)] lg:order-1 lg:max-w-[min(100%,calc(100svh-var(--header-h)-180px),400px)]"
          aria-hidden="true"
        >
          {/* солнышко-цветок с пунктирным облачным контуром вместо обычного круга */}
          <Blob kind="cloud" fill="none" stroke="#A5D8FF" dashed className="absolute inset-[-6%] h-[112%] w-[112%]" />
          <div className="absolute inset-[8%] animate-spin-slow">
            <Blob kind="flower" fill="#FFE59A" className="h-full w-full" />
          </div>
          <div
            className="planet absolute inset-[20%]"
            style={{ background: "radial-gradient(circle at 34% 30%, #FFF7DA 0%, #FFE08A 50%, #FFC24D 100%)" }}
          >
            <span className="absolute left-[18%] top-[24%] h-[12%] w-[12%] rounded-full bg-[#F2A93B]/30" />
            <span className="absolute left-[64%] top-[60%] h-[16%] w-[16%] rounded-full bg-[#F2A93B]/25" />
          </div>
          {/* космонавт выглядывает из-за планеты */}
          <Deco src="/images/mascots/astronaut-3d.webp" className="inset-x-[24%] top-[20%] animate-bob" imgClassName="h-auto w-full drop-shadow-[0_14px_18px_rgba(48,35,79,0.2)]" />
          <Deco src="/images/decorations/satellite.webp" className="right-[-2%] top-[4%] w-[22%] animate-float-slow" />
          <Deco src="/images/decorations/telescope.webp" className="bottom-[0%] left-[0%] w-[24%] animate-float" style={{ animationDelay: "-2s" }} />
          <Deco src="/images/decorations/glowing-star.webp" className="bottom-[6%] right-[4%] w-[16%] animate-twinkle" />
          <CssPlanet size="10%" from="#D8F0FF" to="#7FC4F5" className="left-[6%] top-[8%] animate-bob" />
        </motion.div>

        {/* Текст и ценности (на телефоне — первым, чтобы заголовок был сразу под шапкой) */}
        <div className="order-1 lg:order-2">
          <Heading id="about" eyebrow={t.about.eyebrow} title={t.about.title} squiggle="#FFB9D9" />
          <motion.p
            {...inView(0.4)}
            className="text-pretty mx-auto mt-4 max-w-[60ch] text-center font-semibold leading-relaxed text-ink-soft lg:mx-0 lg:text-left"
            style={{ fontSize: "clamp(0.95rem, 0.88rem + 0.3vw, 1.08rem)" }}
          >
            {t.about.text}
          </motion.p>

          <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-4">
            {t.about.values.map((v, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className={`relative flex flex-col items-center gap-2 p-3 text-center sm:flex-row sm:gap-3 sm:text-left ${i % 2 ? "sm:mt-3" : "sm:mb-3"}`}
                style={{ background: VALUES[i].bg, borderRadius: VALUES[i].radius }}
              >
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center sm:h-14 sm:w-14 ${VALUES[i].clip}`}
                  style={{ background: "#FFFFFFd9" }}
                >
                  <Img src={VALUES[i].img} className="h-7 w-7 sm:h-9 sm:w-9" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.92rem] font-black leading-tight text-ink [overflow-wrap:anywhere] sm:text-base">{v.title}</span>
                  <span className="mt-0.5 block text-xs font-semibold leading-snug text-ink-soft sm:text-sm">{v.text}</span>
                </span>
                <Blob
                  kind={(["flower", "drop", "sun", "heart"] as const)[i]}
                  fill={VALUES[i].accent}
                  className="absolute -right-1 -top-2 h-5 w-5 opacity-90"
                />
              </motion.li>
            ))}
          </ul>

          <div className="mt-3 flex flex-wrap justify-center gap-2.5 lg:justify-start">
            {t.about.facts.map((f, i) => {
              const Icon = factIcons[i];
              return (
                <span key={i} className="inline-flex items-center gap-2 bg-cloud px-3.5 py-2 text-sm font-bold text-ink-soft" style={{ borderRadius: i ? "0.9rem 1.6rem 1.6rem 1.6rem" : "1.6rem 1.6rem 1.6rem 0.9rem" }}>
                  <Icon className="h-4 w-4 text-violet" aria-hidden="true" />
                  <span className="font-black text-ink">{f.value}</span>
                  {f.label}
                </span>
              );
            })}
            <span className="decor inline-flex items-center" aria-hidden="true">
              <Star className="h-5 w-5 animate-twinkle" />
            </span>
          </div>
        </div>
      </div>
    </Section>
  );
}
