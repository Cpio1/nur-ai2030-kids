"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LanguageProvider";
import { Deco, Img } from "./decor/Img";
import { Blob, Dots, Nebula, Sparkle, StarField } from "./decor/Shapes";
import { Heading, Section } from "./Section";

const MEALS = [
  {
    grad: "radial-gradient(circle at 32% 28%, #FFFBEA 0%, #FFE59A 60%, #FFCB52 100%)",
    halo: "#FFD66B",
    clip: "clip-sun",
    badge: "sun" as const,
    imgs: [{ src: "/images/food/pancakes.webp", cls: "inset-[14%]" }],
  },
  {
    grad: "radial-gradient(circle at 32% 28%, #F1FFF6 0%, #C9F2DA 60%, #8EDDB2 100%)",
    halo: "#B8F0D9",
    clip: "clip-flower",
    badge: "flower" as const,
    imgs: [
      { src: "/images/food/red-apple.webp", cls: "left-[12%] top-[20%] w-[52%]" },
      { src: "/images/food/banana.webp", cls: "right-[8%] bottom-[14%] w-[50%] rotate-12" },
    ],
  },
  {
    grad: "radial-gradient(circle at 32% 28%, #FFF1F7 0%, #FFC9E1 60%, #FF9FC9 100%)",
    halo: "#FFB9D9",
    clip: "clip-cloud",
    badge: "heart" as const,
    imgs: [{ src: "/images/food/pot-of-food.webp", cls: "inset-[14%]" }],
  },
  {
    grad: "radial-gradient(circle at 32% 28%, #F0F8FF 0%, #C7E6FF 60%, #8CC8F5 100%)",
    halo: "#A5D8FF",
    clip: "clip-blobC",
    badge: "drop" as const,
    imgs: [
      { src: "/images/food/glass-of-milk.webp", cls: "left-[14%] top-[14%] w-[50%]" },
      { src: "/images/food/cookie.webp", cls: "right-[10%] bottom-[14%] w-[46%] -rotate-12" },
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
      {/* «скатерть»: фестончатая полоска и тематические фигурки */}
      <div
        className="decor absolute inset-x-0 top-0 -z-10 h-3"
        style={{ background: "radial-gradient(circle at 50% 0, #FFE59A 8px, transparent 8.5px) 0 0 / 22px 12px repeat-x" }}
        aria-hidden="true"
      />
      <Blob kind="leaf" fill="#B8F0D9" className="absolute left-[6%] bottom-[18%] -z-10 w-8 -rotate-12 opacity-80" />
      <Blob kind="drop" fill="#A5D8FF" className="absolute right-[8%] top-[22%] -z-10 hidden w-6 opacity-70 md:block" />
      <Dots className="absolute bottom-[12%] right-[6%] -z-10 w-20 opacity-70" colors={["#FFD66B", "#FFB9D9", "#B8F0D9"]} />

      <div className="container-x">
        <div className="relative">
          <Heading id="food" eyebrow={t.food.eyebrow} title={t.food.title} lead={t.food.lead} align="center" color="#D4851A" squiggle="#FFB9D9" />
          <Deco src="/images/decorations/rocket.webp" className="right-[2%] top-0 hidden w-20 animate-rocket lg:block" />
          <Deco src="/images/decorations/sun-with-face.webp" className="left-[4%] top-2 hidden w-16 animate-bob lg:block" />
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
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className={`group flex flex-col items-center text-center ${i % 2 ? "md:mt-10" : ""}`}
                >
                  <div className="relative aspect-square w-[min(40vw,170px)] md:w-[clamp(130px,min(16vw,25svh),210px)]">
                    <div
                      className="decor absolute inset-[-8%] rounded-full opacity-60 transition-transform duration-500 group-hover:scale-110"
                      style={{ background: `radial-gradient(circle, ${m.halo}aa 0%, transparent 68%)` }}
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-0 transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-[1.04]"
                      style={{ filter: "drop-shadow(0 14px 16px rgba(48,35,79,0.14))" }}
                    >
                      <div className={`relative h-full w-full ${m.clip}`} style={{ background: m.grad }}>
                        <span className="absolute left-[18%] top-[62%] h-[12%] w-[12%] rounded-full bg-black/5" />
                        <span className="absolute left-[66%] top-[26%] h-[8%] w-[8%] rounded-full bg-white/60" />
                      </div>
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
                    <span className="absolute -left-1 top-0 grid h-10 w-10 place-items-center sm:h-11 sm:w-11" aria-hidden="true">
                      <Blob kind={m.badge} fill="#FFFFFF" className="absolute inset-0 h-full w-full drop-shadow-[0_6px_8px_rgba(48,35,79,0.18)]" />
                      <span className="relative text-sm font-black text-ink sm:text-base">{i + 1}</span>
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
