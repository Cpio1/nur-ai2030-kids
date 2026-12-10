"use client";

import { motion } from "framer-motion";
import { ArrowDown, MessageCircleHeart } from "lucide-react";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { Img } from "./decor/Img";
import { CssPlanet, Nebula, Orbit, Sparkle, Star, StarField, Wave } from "./decor/Shapes";

const STARS = [
  { x: "4%", y: "18%", s: 14, c: "#FFD66B", d: 0 },
  { x: "46%", y: "12%", s: 10, c: "#FFB9D9", d: 1.1, kind: "sparkle" as const },
  { x: "38%", y: "78%", s: 12, c: "#A5D8FF", d: 0.6 },
  { x: "92%", y: "84%", s: 16, c: "#FFD66B", d: 1.8 },
  { x: "60%", y: "6%", s: 6, c: "#7954D1", d: 0.3, kind: "dot" as const },
  { x: "18%", y: "70%", s: 6, c: "#FFB9D9", d: 2.2, kind: "dot" as const },
  { x: "28%", y: "8%", s: 5, c: "#A5D8FF", d: 1.4, kind: "dot" as const },
  { x: "97%", y: "30%", s: 12, c: "#7954D1", d: 0.8, kind: "sparkle" as const },
];

const STAT_COLORS = ["#FFD66B", "#A5D8FF", "#FFB9D9", "#E8DDFF"];

export function Hero() {
  const { t } = useLang();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-x-clip pt-[var(--header-h)]"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 78% 40%, #E8DDFF 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 10% 90%, #A5D8FF55 0%, transparent 70%), linear-gradient(180deg, #F8F5FF 0%, #F3EDFF 100%)",
      }}
    >
      <div className="stardust decor absolute inset-0 -z-20 opacity-70" aria-hidden="true" />
      <StarField stars={STARS} />
      <Nebula className="-left-24 top-10 h-72 w-72" color="#FFB9D9" style={{ opacity: 0.35 }} />
      <Nebula className="right-[-6rem] top-[30%] h-80 w-80" color="#A5D8FF" style={{ opacity: 0.4 }} />

      <div className="container-x grid flex-1 items-center gap-4 py-[clamp(0.75rem,3svh,2.5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* Текст */}
        <div className="relative z-10 order-2 text-center lg:order-1 lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-violet shadow-[0_6px_16px_-10px_#7954d1]"
          >
            <Sparkle className="h-3 w-3" color="#FFB9D9" />
            {t.hero.badge}
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="relative mt-3 inline-block font-black leading-[0.95] tracking-[-0.02em] text-ink"
            style={{ fontSize: "clamp(2.6rem, 1.4rem + 5vw, 5.4rem)" }}
          >
            <span className="bg-linear-to-br from-[#5a37ad] via-violet to-[#c06bd6] bg-clip-text text-transparent">{site.brand}</span>
            <Star className="absolute -right-6 -top-3 h-6 w-6 animate-twinkle sm:-right-8 sm:h-8 sm:w-8" />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="text-balance mx-auto mt-3 max-w-[30ch] font-extrabold leading-tight text-ink lg:mx-0"
            style={{ fontSize: "clamp(1.15rem, 0.9rem + 1.1vw, 1.75rem)" }}
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="text-pretty mx-auto mt-3 max-w-[46ch] font-semibold text-ink-soft lg:mx-0"
            style={{ fontSize: "clamp(0.95rem, 0.88rem + 0.3vw, 1.1rem)" }}
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mx-auto mt-5 grid max-w-[420px] grid-cols-2 gap-2.5 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-3 lg:justify-start"
          >
            <a href="#contacts" className="btn btn-primary max-sm:!whitespace-normal max-sm:!px-3 max-sm:!text-[0.9rem]">
              <MessageCircleHeart className="h-5 w-5 shrink-0" />
              {t.hero.ctaContact}
            </a>
            <a href="#about" className="btn btn-soft max-sm:!whitespace-normal max-sm:!px-3 max-sm:!text-[0.9rem]">
              {t.hero.ctaAbout}
              <ArrowDown className="h-4 w-4 shrink-0" />
            </a>
          </motion.div>
        </div>

        {/* Космическая композиция */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="decor relative order-1 mx-auto aspect-square w-full max-w-[min(62vw,32svh,260px)] sm:max-w-[min(320px,36svh)] lg:order-2 lg:max-w-[min(100%,calc(100svh-var(--header-h)-250px),560px)]"
          aria-hidden="true"
        >
          {/* орбиты */}
          <Orbit className="animate-spin-slower inset-[-6%]" />
          <Orbit className="inset-[8%]" color="#FFB9D9" style={{ opacity: 0.6 }} />

          {/* большая планета */}
          <div
            className="planet absolute inset-[16%]"
            style={{ background: "radial-gradient(circle at 34% 30%, #F1EAFF 0%, #C9B5FF 45%, #9C7BE6 100%)" }}
          >
            <span className="absolute left-[18%] top-[56%] h-[18%] w-[18%] rounded-full bg-[#7954D1]/20" />
            <span className="absolute left-[60%] top-[66%] h-[11%] w-[11%] rounded-full bg-[#7954D1]/15" />
            <span className="absolute left-[64%] top-[20%] h-[9%] w-[9%] rounded-full bg-white/50" />
          </div>

          {/* космонавт — главный маскот */}
          <div className="absolute inset-x-[16%] bottom-[10%] top-[2%] animate-float">
            <Img
              src="/images/mascots/astronaut-flag.svg"
              alt=""
              width={1395}
              height={1685}
              priority
              className="h-full w-full object-contain drop-shadow-[0_18px_22px_rgba(48,35,79,0.25)]"
            />
          </div>

          {/* луна */}
          <div className="absolute -right-[2%] top-[0%] w-[24%] animate-bob" style={{ animationDelay: "-1s" }}>
            <Img src="/images/decorations/first-quarter-moon-face.png" width={256} height={256} className="h-auto w-full" priority />
          </div>

          {/* ракета */}
          <div className="absolute bottom-[4%] left-[-4%] w-[23%] animate-rocket">
            <Img src="/images/decorations/rocket.png" width={256} height={256} className="h-auto w-full" priority />
          </div>

          {/* планета с кольцом */}
          <div className="absolute left-[0%] top-[10%] w-[19%] animate-float-slow" style={{ animationDelay: "-3s" }}>
            <Img src="/images/decorations/ringed-planet.png" width={256} height={256} className="h-auto w-full" priority />
          </div>

          {/* летающая тарелка */}
          <div className="absolute bottom-[18%] right-[-6%] w-[18%] animate-drift">
            <Img src="/images/decorations/flying-saucer.png" width={256} height={256} className="h-auto w-full" />
          </div>

          <CssPlanet size="9%" from="#FFE9A8" to="#FFC94A" className="right-[22%] bottom-[2%] animate-bob" />
          <CssPlanet size="7%" from="#FFD9EA" to="#FF9CC7" className="left-[26%] top-[-2%] animate-bob" style={{ animationDelay: "-2s" }} />
          <Star className="absolute right-[18%] top-[22%] h-[5%] w-[5%] animate-twinkle" />
          <Sparkle className="absolute left-[12%] bottom-[34%] h-[4%] w-[4%] animate-twinkle" color="#A5D8FF" />
        </motion.div>
      </div>

      {/* Показатели */}
      <div className="container-x relative z-10 pb-[clamp(0.75rem,3svh,2.5rem)]">
        <motion.ul
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mx-auto grid max-w-[980px] grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4"
        >
          {t.hero.stats.map((s, i) => (
            <li
              key={i}
              className="group flex items-center gap-3 rounded-[1.4rem] bg-white/85 px-3 py-2.5 shadow-[0_14px_30px_-20px_#30234f80] backdrop-blur sm:px-4 sm:py-3"
              style={{ borderRadius: i % 2 ? "1.6rem 1rem 1.6rem 1rem" : "1rem 1.6rem 1rem 1.6rem" }}
            >
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full transition-transform group-hover:rotate-12 sm:h-11 sm:w-11"
                style={{ background: STAT_COLORS[i] }}
              >
                <Star className="h-5 w-5" color="#fff" />
              </span>
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="truncate text-[1.02rem] font-black text-ink sm:text-lg">{s.value}</span>
                <span className="truncate text-xs font-bold text-ink-soft sm:text-sm">{s.label}</span>
              </span>
            </li>
          ))}
        </motion.ul>
      </div>

      <Wave fill="#FFFFFF" className="-mb-px" variant={0} />
    </section>
  );
}
