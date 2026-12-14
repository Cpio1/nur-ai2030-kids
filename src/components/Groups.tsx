"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LanguageProvider";
import { Deco, Img } from "./decor/Img";
import { Blob, Dots, Nebula, Sparkle, Star, StarField, type ShapeKind } from "./decor/Shapes";
import { Heading, Section } from "./Section";

const PLANETS = [
  {
    grad: "radial-gradient(circle at 32% 28%, #FFE7F2 0%, #FFB9D9 55%, #F28DBB 100%)",
    ring: "#7954D1",
    img: "/images/decorations/teddy-bear.webp",
    num: "#F28DBB",
    spot: "#E0679F33",
    back: "cloud" as ShapeKind,
    backFill: "#FFE3F0",
    label: "#FFE3F0",
    radius: "1.6rem 1.6rem 1.6rem 0.6rem",
  },
  {
    grad: "radial-gradient(circle at 32% 28%, #EAF6FF 0%, #A5D8FF 55%, #6DB5EE 100%)",
    ring: "#FFD66B",
    img: "/images/decorations/balloon.webp",
    num: "#4F9EDD",
    spot: "#3A86C933",
    back: "flower" as ShapeKind,
    backFill: "#DCEFFF",
    label: "#DCEFFF",
    radius: "1.6rem 0.6rem 1.6rem 1.6rem",
  },
  {
    grad: "radial-gradient(circle at 32% 28%, #FFF6D8 0%, #FFD66B 55%, #F5B83A 100%)",
    ring: "#FFB9D9",
    img: "/images/decorations/puzzle-piece.webp",
    num: "#E59F1F",
    spot: "#D68A0A33",
    back: "blobB" as ShapeKind,
    backFill: "#FFF1C7",
    label: "#FFF1C7",
    radius: "0.6rem 1.6rem 1.6rem 1.6rem",
  },
];

const STARS = [
  { x: "8%", y: "14%", s: 14, c: "#FFD66B", d: 0.4 },
  { x: "90%", y: "10%", s: 10, c: "#7954D1", d: 1.4, kind: "sparkle" as const },
  { x: "52%", y: "90%", s: 12, c: "#FFB9D9", d: 0.9 },
  { x: "20%", y: "86%", s: 6, c: "#7954D1", d: 2.2, kind: "dot" as const },
  { x: "75%", y: "40%", s: 6, c: "#FFD66B", d: 1.1, kind: "dot" as const },
];

export function Groups() {
  const { t } = useLang();

  return (
    <Section id="groups" bg="#EEF6FF" nextBg="#FFF7E6" wave={2}>
      <StarField stars={STARS} />
      <Nebula className="right-[-5rem] top-16 h-72 w-72" color="#E8DDFF" />
      <Deco src="/images/decorations/comet.webp" className="left-[2%] top-[38%] hidden w-16 animate-drift md:block" />
      <Deco src="/images/decorations/flying-saucer.webp" className="right-[3%] bottom-[16%] hidden w-14 animate-float md:block" />
      {/* пузырьки и конфетти фона */}
      <div className="decor absolute left-[10%] top-[16%] -z-10 hidden h-10 w-10 rounded-full md:block border-2 border-[#A5D8FF]" aria-hidden="true" />
      <div className="decor absolute left-[14%] top-[24%] -z-10 hidden h-4 w-4 rounded-full md:block bg-[#FFB9D9]/70" aria-hidden="true" />
      <div className="decor absolute right-[12%] top-[20%] -z-10 hidden h-14 w-14 rounded-full border-2 border-dashed border-[#B79CFF] md:block" aria-hidden="true" />
      <Dots className="absolute bottom-[10%] left-[4%] -z-10 w-20 opacity-70" />
      <Blob kind="heart" fill="#FFB9D9" className="absolute right-[6%] top-[8%] -z-10 w-6 rotate-12 opacity-70" />

      <div className="container-x">
        <Heading id="groups" eyebrow={t.groups.eyebrow} title={t.groups.title} lead={t.groups.lead} align="center" squiggle="#A5D8FF" />

        <ul className="mt-4 flex flex-wrap justify-center gap-2" aria-label={t.groups.title}>
          {t.groups.chips.map((c, i) => (
            <li
              key={i}
              className="inline-flex items-center gap-1.5 bg-white py-1.5 pl-2 pr-3.5 text-sm font-extrabold text-ink shadow-[0_8px_18px_-14px_#30234f]"
              style={{ borderRadius: ["1.2rem 1.2rem 1.2rem 0.4rem", "1.2rem", "1.2rem 1.2rem 0.4rem 1.2rem"][i % 3] }}
            >
              <Blob kind={(["sun", "heart", "cloud"] as const)[i % 3]} fill={["#FFD66B", "#FFB9D9", "#A5D8FF"][i % 3]} className="h-4 w-4 shrink-0" />
              {c}
            </li>
          ))}
        </ul>

        <div className="relative mt-5 lg:mt-7">
          {/* орбитальный путь между планетами */}
          <svg
            viewBox="0 0 1000 220"
            preserveAspectRatio="none"
            className="decor absolute inset-x-[6%] top-[18%] hidden h-[60%] w-[88%] md:block"
            aria-hidden="true"
          >
            <path d="M20 170 C 220 20, 380 10, 500 70 S 780 200, 980 60" fill="none" stroke="#7954D1" strokeOpacity="0.3" strokeWidth="3" strokeDasharray="4 12" strokeLinecap="round" />
          </svg>

          <ul className="relative grid gap-3 md:grid-cols-3 md:gap-6">
            {PLANETS.map((p, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`group flex items-center gap-7 px-2 md:flex-col md:gap-3 md:px-0 ${
                  i === 1 ? "flex-row-reverse md:mt-10" : i === 2 ? "md:-mt-2" : "md:mt-1"
                }`}
              >
                <div
                  className="relative aspect-square w-[clamp(96px,min(30vw,16svh),140px)] shrink-0 md:w-[clamp(110px,min(15vw,21svh),200px)]"
                >
                  {/* своя фигура-подложка у каждой группы: облако, цветок, клякса */}
                  <Blob
                    kind={p.back}
                    fill={p.backFill}
                    className={`absolute inset-[-14%] h-[128%] w-[128%] transition-transform duration-700 group-hover:rotate-6 ${i === 1 ? "animate-spin-slow" : ""}`}
                  />
                  {/* кольцо позади */}
                  <div
                    className="decor absolute left-1/2 top-1/2 h-[36%] w-[124%] md:w-[150%] -translate-x-1/2 -translate-y-1/2 -rotate-[14deg] rounded-[50%] border-[6px] transition-transform duration-700 group-hover:-rotate-[2deg] group-focus-within:-rotate-[2deg]"
                    style={{ borderColor: p.ring, opacity: 0.85 }}
                    aria-hidden="true"
                  />
                  <div
                    className="planet absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.06] group-focus-within:scale-[1.06]"
                    style={{ background: p.grad }}
                  >
                    <span className="absolute left-[18%] top-[58%] h-[18%] w-[18%] rounded-full" style={{ background: p.spot }} />
                    <span className="absolute left-[64%] top-[66%] h-[11%] w-[11%] rounded-full" style={{ background: p.spot }} />
                    <span className="absolute left-[60%] top-[18%] h-[10%] w-[10%] rounded-full bg-white/50" />
                  </div>
                  {/* передняя часть кольца */}
                  <div
                    className="decor absolute left-1/2 top-1/2 h-[36%] w-[124%] md:w-[150%] -translate-x-1/2 -translate-y-1/2 -rotate-[14deg] rounded-[50%] border-[6px] border-t-transparent border-x-transparent transition-transform duration-700 group-hover:-rotate-[2deg] group-focus-within:-rotate-[2deg]"
                    style={{ borderBottomColor: p.ring }}
                    aria-hidden="true"
                  />
                  {/* житель планеты */}
                  <div className="decor absolute -top-[18%] left-1/2 w-[42%] -translate-x-1/2 transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-6" aria-hidden="true">
                    <Img src={p.img} className="h-auto w-full animate-bob" style={{ animationDelay: `${-i}s` }} />
                  </div>
                  {/* номер */}
                  <span
                    className="absolute inset-0 grid place-items-center pt-[14%] text-[clamp(2.4rem,9vw,4.2rem)] font-black text-white drop-shadow-[0_3px_0_rgba(48,35,79,0.18)]"
                    aria-hidden="true"
                    style={{ WebkitTextStroke: `2px ${p.num}` }}
                  >
                    {i + 1}
                  </span>
                  <Sparkle className="decor absolute -right-1 top-[30%] h-4 w-4 animate-twinkle" color="#fff" />
                </div>

                <div
                  className={`min-w-0 flex-1 px-3.5 py-2.5 md:flex-none md:text-center ${i === 1 ? "text-right md:text-center" : ""}`}
                  style={{ background: `${p.label}cc`, borderRadius: p.radius }}
                >
                  <h3 className="text-lg font-black text-ink md:text-2xl">{t.groups.names[i]}</h3>
                  <p className={`mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-ink-soft ${i === 1 ? "flex-row-reverse md:flex-row" : ""}`}>
                    <Star className="h-3.5 w-3.5 shrink-0" />
                    {t.groups.planetTag}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
