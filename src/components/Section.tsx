"use client";

import { motion, type Variants } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { Wave } from "./decor/Shapes";
import { Sparkle } from "./decor/Shapes";

export const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } },
};

export function Section({
  id,
  bg,
  nextBg,
  wave = 0,
  children,
  className = "",
  style,
}: {
  id: string;
  bg: string;
  nextBg: string;
  wave?: 0 | 1 | 2;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section ${className}`} style={{ background: bg, ...style }}>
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
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  color?: string;
}) {
  const center = align === "center";
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className={center ? "mx-auto text-center" : "text-center lg:text-left"}
    >
      <p className="eyebrow inline-flex items-center gap-2" style={{ color }}>
        <Sparkle className="h-3 w-3" color="#FFD66B" />
        {eyebrow}
      </p>
      <h2 id={`${id}-title`} className="h-section mt-2 text-ink">
        {title}
      </h2>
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
