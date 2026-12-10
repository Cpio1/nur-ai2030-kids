"use client";

import { motion } from "framer-motion";
import { Clock3, Languages } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { Img } from "./decor/Img";
import { CssPlanet, Nebula, Orbit, Star, StarField } from "./decor/Shapes";
import { Heading, Section, reveal } from "./Section";

const VALUES = [
  { img: "/images/decorations/growing-heart.png", bg: "#FFE3F0", shape: "58% 42% 52% 48% / 46% 54% 46% 54%" },
  { img: "/images/decorations/seedling.png", bg: "#E3F7EE", shape: "44% 56% 40% 60% / 58% 42% 58% 42%" },
  { img: "/images/decorations/shield.png", bg: "#E4F2FF", shape: "52% 48% 60% 40% / 40% 60% 40% 60%" },
  { img: "/images/decorations/artist-palette.png", bg: "#FFF4D6", shape: "40% 60% 48% 52% / 54% 46% 54% 46%" },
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

      <div className="container-x grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        {/* Композиция: планета + космонавт */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="decor relative mx-auto aspect-square w-full max-w-[min(56vw,28svh,280px)] sm:max-w-[min(340px,34svh)] lg:max-w-[min(100%,calc(100svh-var(--header-h)-160px),440px)]"
          aria-hidden="true"
        >
          <Orbit className="inset-[-4%] animate-spin-slower" color="#A5D8FF" style={{ opacity: 0.7 }} />
          <div
            className="planet absolute inset-[10%]"
            style={{ background: "radial-gradient(circle at 34% 30%, #FFF7DA 0%, #FFE08A 50%, #FFC24D 100%)" }}
          >
            <span className="absolute left-[20%] top-[24%] h-[14%] w-[14%] rounded-full bg-[#F2A93B]/30" />
            <span className="absolute left-[62%] top-[58%] h-[20%] w-[20%] rounded-full bg-[#F2A93B]/25" />
            <span className="absolute left-[30%] top-[70%] h-[9%] w-[9%] rounded-full bg-[#F2A93B]/25" />
          </div>
          {/* космонавт выглядывает из-за планеты */}
          <div className="absolute inset-x-[22%] top-[18%] animate-bob">
            <Img src="/images/mascots/astronaut-3d.png" width={256} height={256} className="h-auto w-full drop-shadow-[0_14px_18px_rgba(48,35,79,0.2)]" />
          </div>
          <div className="absolute right-[-2%] top-[4%] w-[22%] animate-float-slow">
            <Img src="/images/decorations/satellite.png" width={256} height={256} className="h-auto w-full" />
          </div>
          <div className="absolute bottom-[0%] left-[0%] w-[24%] animate-float" style={{ animationDelay: "-2s" }}>
            <Img src="/images/decorations/telescope.png" width={256} height={256} className="h-auto w-full" />
          </div>
          <div className="absolute bottom-[6%] right-[4%] w-[16%] animate-twinkle">
            <Img src="/images/decorations/glowing-star.png" width={256} height={256} className="h-auto w-full" />
          </div>
          <CssPlanet size="10%" from="#D8F0FF" to="#7FC4F5" className="left-[6%] top-[8%] animate-bob" />
        </motion.div>

        {/* Текст и ценности */}
        <div>
          <Heading id="about" eyebrow={t.about.eyebrow} title={t.about.title} />
          <motion.p
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="text-pretty mx-auto mt-4 max-w-[60ch] text-center font-semibold leading-relaxed text-ink-soft lg:mx-0 lg:text-left"
            style={{ fontSize: "clamp(0.95rem, 0.88rem + 0.3vw, 1.08rem)" }}
          >
            {t.about.text}
          </motion.p>

          <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-4">
            {t.about.values.map((v, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 20, rotate: i % 2 ? 2 : -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="flex items-center gap-3 rounded-[1.75rem] p-2.5 pr-3 sm:p-3"
                style={{ background: VALUES[i].bg, marginTop: i % 2 ? "0.75rem" : 0, marginBottom: i % 2 ? 0 : "0.75rem" }}
              >
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center bg-white/80 sm:h-14 sm:w-14"
                  style={{ borderRadius: VALUES[i].shape }}
                >
                  <Img src={VALUES[i].img} width={256} height={256} className="h-8 w-8 sm:h-10 sm:w-10" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.95rem] font-black leading-tight text-ink sm:text-base">{v.title}</span>
                  <span className="mt-0.5 block text-xs font-semibold leading-snug text-ink-soft sm:text-sm">{v.text}</span>
                </span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-2 flex flex-wrap justify-center gap-2.5 lg:justify-start">
            {t.about.facts.map((f, i) => {
              const Icon = factIcons[i];
              return (
                <span key={i} className="inline-flex items-center gap-2 rounded-full bg-cloud px-3.5 py-2 text-sm font-bold text-ink-soft">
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
