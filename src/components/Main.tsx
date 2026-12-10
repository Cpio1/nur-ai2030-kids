"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { useLang } from "@/i18n/LanguageProvider";

/** Плавное переключение языка + уважение prefers-reduced-motion для всех анимаций Framer Motion. */
export function Main({ children }: { children: ReactNode }) {
  const { switching } = useLang();
  return (
    <MotionConfig reducedMotion="user">
      <main
        id="main"
        className="transition-[opacity,filter] duration-150 ease-out"
        style={{ opacity: switching ? 0.15 : 1, filter: switching ? "blur(2px)" : "none" }}
      >
        {children}
      </main>
    </MotionConfig>
  );
}
