"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LanguageProvider";
import { Img } from "./decor/Img";
import { Nebula, Sparkle, StarField } from "./decor/Shapes";
import { Heading, Section } from "./Section";

const MEALS = [
  {
    grad: "radial-gradient(circle at 32% 28%, #FFFBEA 0%, #FFE59A 60%, #FFCB52 100%)",
    halo: "#FFD66B",
    imgs: [{ src: "/images/food/pancakes.png", cls: "inset-[14%]" }],
  },
  {
    grad: "radial-gradient(circle at 32% 28%, #F1FFF6 0%, #C9F2DA 60%, #8EDDB2 100%)",
    halo: "#B8F0D9",
    imgs: [
      { src: "/images/food/red-apple.png", cls: "left-[12%] top-[20%] w-[52%]" },
      { src: "/images/food/banana.png", cls: "right-[8%] bottom-[14%] w-[50%] rotate-12" },
    ],
  },
  {
    grad: "radial-gradient(circle at 32% 28%, #FFF1F7 0%, #FFC9E1 60%, #FF9FC9 100%)",
    halo: "#FFB9D9",
    imgs: [{ src: "/images/food/pot-of-food.png", cls: "inset-[14%]" }],
  },
  {
    grad: "radial-gradient(circle at 32% 28%, #F0F8FF 0%, #C7E6FF 60%, #8CC8F5 100%)",
    halo: "#A5D8FF",
    imgs: [
      { src: "/images/food/glass-of-milk.png", cls: "left-[14%] top-[14%] w-[50%]" },
      { src: "/images/food/cookie.png", cls: "right-[10%] bottom-[14%] w-[46%] -rotate-12" },
    ],
  },
];

const STARS = [
  { x: "5%", y: "10%", s: 14, c: "#FFB9D9", d: 0.2 },
  { x: "93%", y: "14%", s: 12, c: "#FFD66B", d: 1.0 },
  { x: "60%", y: "8%", s: 8, c: "#7954D1", d: 1.8, kind: "sparkle" as const },
  { x: "30%", y: "92%", s: 6, c: "#7954D1", d: 0.6, kind: "dot" as const },
  { x: "82%", y: "86%", s: 10, c: "#A5D8FF", d: 2.4, kind: "sparkle" as const },
];

export function Food() {
  const { t } = useLang();

  return (
    <Section id="food" bg="#FFF7E6" nextBg="#FFF0F7" wave={0}>
      <StarField stars={STARS} />
      <Nebula className="-left-16 top-1/3 h-64 w-64" color="#FFD66B" style={{ opacity: 0.3 }} />
      <Nebula className="-right-16 bottom-10 h-64 w-64" color="#FFB9D9" style={{ opacity: 0.35 }} />

      <div className="container-x">
        <div className="relative">
          <Heading id="food" eyebrow={t.food.eyebrow} title={t.food.title} lead={t.food.lead} align="center" color="#D4851A" />
          <div className="decor absolute right-[2%] top-0 hidden w-20 animate-rocket lg:block" aria-hidden="true">
            <Img src="/images/decorations/rocket.png" width={256} height={256} className="h-auto w-full" />
          </div>
          <div className="decor absolute left-[4%] top-2 hidden w-16 animate-bob lg:block" aria-hidden="true">
            <Img src="/images/decorations/sun-with-face.png" width={256} height={256} className="h-auto w-full" />
          </div>
        </div>

        <div className="relative mt-6 lg:mt-10">
          {/* траектория полёта */}
          <svg
            viewBox="0 0 1000 160"
            preserveAspectRatio="none"
            className="decor absolute inset-x-[8%] top-[8%] hidden h-[48%] w-[84%] md:block"
            aria-hidden="true"
          >
            <path
              d="M10 120 C 120 20, 220 20, 340 90 S 560 150, 660 70 S 880 10, 990 90"
              fill="none"
              stroke="#D4851A"
              strokeOpacity="0.35"
              strokeWidth="3"
              strokeDasharray="2 12"
              strokeLinecap="round"
            />
          </svg>

          <ol className="relative grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-6 md:grid-cols-4 md:gap-6">
            {t.food.meals.map((meal, i) => {
              const m = MEALS[i];
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 50, scale: 0.6, rotate: -20 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: i * 0.12, type: "spring", stiffness: 160, damping: 15 }}
                  className={`group flex flex-col items-center text-center ${i % 2 ? "md:mt-10" : ""}`}
                >
                  <div className="relative aspect-square w-[min(40vw,170px)] md:w-[clamp(140px,min(17vw,27svh),220px)]">
                    <div
                      className="decor absolute inset-[-8%] rounded-full opacity-60 transition-transform duration-500 group-hover:scale-110"
                      style={{ background: `radial-gradient(circle, ${m.halo}aa 0%, transparent 68%)` }}
                      aria-hidden="true"
                    />
                    <div
                      className="planet absolute inset-0 transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-[1.04]"
                      style={{ background: m.grad }}
                    >
                      <span className="absolute left-[14%] top-[64%] h-[12%] w-[12%] rounded-full bg-black/5" />
                      <span className="absolute left-[72%] top-[24%] h-[8%] w-[8%] rounded-full bg-white/60" />
                    </div>
                    {m.imgs.map((im, k) => (
                      <div key={k} className={`absolute ${im.cls} transition-transform duration-500 group-hover:-translate-y-1.5`}>
                        <Img
                          src={im.src}
                          alt={k === 0 ? t.food.imageAlt[i] : ""}
                          width={256}
                          height={256}
                          className="h-full w-full object-contain drop-shadow-[0_10px_10px_rgba(48,35,79,0.18)]"
                        />
                      </div>
                    ))}
                    <span
                      className="absolute -left-1 top-1 grid h-9 w-9 place-items-center rounded-full bg-white text-sm font-black text-ink shadow-[0_6px_14px_-6px_#30234f80] sm:h-10 sm:w-10 sm:text-base"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <Sparkle className="decor absolute -right-1 bottom-[18%] h-4 w-4 animate-twinkle" color="#fff" />
                  </div>
                  <h3 className="mt-3 text-[1.02rem] font-black leading-tight text-ink sm:text-lg md:text-xl">{meal}</h3>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </Section>
  );
}
