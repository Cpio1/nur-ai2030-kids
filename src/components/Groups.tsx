"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LanguageProvider";
import { Img } from "./decor/Img";
import { Nebula, Sparkle, Star, StarField } from "./decor/Shapes";
import { Heading, Section } from "./Section";

const PLANETS = [
  {
    grad: "radial-gradient(circle at 32% 28%, #FFE7F2 0%, #FFB9D9 55%, #F28DBB 100%)",
    ring: "#7954D1",
    img: "/images/decorations/teddy-bear.png",
    num: "#F28DBB",
    spot: "#E0679F33",
  },
  {
    grad: "radial-gradient(circle at 32% 28%, #EAF6FF 0%, #A5D8FF 55%, #6DB5EE 100%)",
    ring: "#FFD66B",
    img: "/images/decorations/balloon.png",
    num: "#4F9EDD",
    spot: "#3A86C933",
  },
  {
    grad: "radial-gradient(circle at 32% 28%, #FFF6D8 0%, #FFD66B 55%, #F5B83A 100%)",
    ring: "#FFB9D9",
    img: "/images/decorations/puzzle-piece.png",
    num: "#E59F1F",
    spot: "#D68A0A33",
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
      <div className="decor absolute left-[2%] top-[38%] hidden w-16 animate-drift md:block" aria-hidden="true">
        <Img src="/images/decorations/comet.png" width={256} height={256} className="h-auto w-full" />
      </div>
      <div className="decor absolute right-[3%] bottom-[16%] hidden w-14 animate-float md:block" aria-hidden="true">
        <Img src="/images/decorations/flying-saucer.png" width={256} height={256} className="h-auto w-full" />
      </div>

      <div className="container-x">
        <Heading id="groups" eyebrow={t.groups.eyebrow} title={t.groups.title} lead={t.groups.lead} align="center" />

        <ul className="mt-4 flex flex-wrap justify-center gap-2" aria-label={t.groups.title}>
          {t.groups.chips.map((c, i) => (
            <li
              key={i}
              className="rounded-full bg-white px-3.5 py-1.5 text-sm font-extrabold text-ink shadow-[0_8px_18px_-14px_#30234f]"
            >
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
                initial={{ opacity: 0, y: 40, scale: 0.85 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: i * 0.12, type: "spring", stiffness: 140, damping: 16 }}
                className={`group flex items-center gap-7 px-2 md:flex-col md:gap-3 md:px-0 ${
                  i === 1 ? "flex-row-reverse md:mt-10" : i === 2 ? "md:-mt-2" : "md:mt-1"
                }`}
              >
                <div
                  className="relative aspect-square w-[clamp(104px,min(34vw,18svh),150px)] shrink-0 md:w-[clamp(120px,min(17vw,23svh),230px)]"
                >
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
                    <Img src={p.img} width={256} height={256} className="h-auto w-full animate-bob" style={{ animationDelay: `${-i}s` }} />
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

                <div className={`min-w-0 flex-1 md:flex-none md:text-center ${i === 1 ? "text-right md:text-center" : ""}`}>
                  <h3 className="text-xl font-black text-ink md:text-2xl">{t.groups.names[i]}</h3>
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
