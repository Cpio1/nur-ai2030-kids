"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { Sparkle, Squiggle, Wave } from "./decor/Shapes";

const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } },
};

/** Общие props плавного появления блока при прокрутке. */
export const inView = (amount = 0.3) =>
  ({ variants: reveal, initial: "hidden", whileInView: "show", viewport: { once: true, amount } }) as const;

export function Section({
  id,
  bg,
  nextBg,
  wave = 0,
  children,
}: {
  id: string;
  bg: string;
  nextBg: string;
  wave?: 0 | 1 | 2;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section" style={{ background: bg }}>
      {children}
      <div className="absolute inset-x-0 bottom-[-1px] -z-10">
        <Wave fill={nextBg} variant={wave} />
      </div>
    </section>
  );
}

export function Heading({
  id,
  eyebrow,
  title,
  lead,
  align = "left",
  color = "#7954D1",
  squiggle = "#FFD66B",
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  color?: string;
  /** цвет волнистого подчёркивания — у каждого раздела свой */
  squiggle?: string;
}) {
  const center = align === "center";
  return (
    <motion.div
      {...inView(0.4)}
      className={center ? "mx-auto text-center" : "text-center lg:text-left"}
    >
      <p className="eyebrow inline-flex items-center gap-2" style={{ color }}>
        <Sparkle className="h-3 w-3" color="#FFD66B" />
        {eyebrow}
      </p>
      <h2 id={`${id}-title`} className="h-section mt-2 text-ink">
        {title}
      </h2>
      <Squiggle
        className={`mt-1.5 h-2.5 w-24 sm:w-28 ${center ? "mx-auto" : "mx-auto lg:mx-0"}`}
        color={squiggle}
      />
      {lead && (
        <p
          className={`text-pretty mt-3 max-w-[52ch] font-semibold text-ink-soft ${center ? "mx-auto" : "mx-auto lg:mx-0"}`}
          style={{ fontSize: "clamp(0.95rem, 0.88rem + 0.3vw, 1.08rem)" }}
        >
          {lead}
        </p>
      )}
    </motion.div>
  );
}
