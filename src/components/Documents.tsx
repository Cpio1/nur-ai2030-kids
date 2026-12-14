"use client";

import { motion } from "framer-motion";
import { ExternalLink, Hourglass } from "lucide-react";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { Deco } from "./decor/Img";
import { Blob, Dots, Nebula, Sparkle, Star, StarField } from "./decor/Shapes";
import { Heading, Section, inView } from "./Section";

const STARS = [
  { x: "8%", y: "20%", s: 12, c: "#FFD66B", d: 0.3 },
  { x: "88%", y: "8%", s: 10, c: "#FFB9D9", d: 1.3, kind: "sparkle" as const },
  { x: "94%", y: "60%", s: 14, c: "#A5D8FF", d: 0.9 },
  { x: "40%", y: "88%", s: 6, c: "#7954D1", d: 2, kind: "dot" as const },
  { x: "4%", y: "70%", s: 6, c: "#FFB9D9", d: 1.5, kind: "dot" as const },
];

function providerName(url: string) {
  try {
    const host = new URL(url).hostname;
    if (host.includes("google")) return "Google Drive";
    if (host.includes("mail.ru")) return "Облако Mail.ru";
    return host;
  } catch {
    return "";
  }
}

export function Documents() {
  const { t } = useLang();
  const url: string = site.documents.url;
  const provider = url ? providerName(url) : "";

  return (
    <Section id="documents" bg="#F3EDFF" nextBg="#FFFFFF" wave={2}>
      <StarField stars={STARS} />
      <Nebula className="-left-24 top-1/4 h-80 w-80" color="#A5D8FF" style={{ opacity: 0.35 }} />
      {/* лёгкая «тетрадная» сетка точек и пара фигурок */}
      <div
        className="decor absolute inset-0 -z-10 opacity-50"
        style={{ backgroundImage: "radial-gradient(#B79CFF55 1.2px, transparent 1.6px)", backgroundSize: "26px 26px", maskImage: "radial-gradient(ellipse 70% 60% at 30% 50%, #000 20%, transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 30% 50%, #000 20%, transparent 75%)" }}
        aria-hidden="true"
      />
      <Blob kind="cloud" fill="#FFFFFF" className="absolute right-[4%] top-[8%] -z-10 w-20 opacity-80 animate-drift sm:w-28" />
      <Blob kind="drop" fill="#FFB9D9" className="absolute bottom-[16%] left-[4%] -z-10 w-6 rotate-[200deg] opacity-60" />
      <Dots className="absolute bottom-[10%] right-[30%] -z-10 hidden w-20 opacity-60 lg:block" colors={["#B79CFF", "#FFD66B", "#A5D8FF"]} />

      <div className="container-x grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="order-1">
          <Heading id="documents" eyebrow={t.documents.eyebrow} title={t.documents.title} lead={t.documents.lead} squiggle="#B79CFF" />

          <motion.div
            {...inView(0.5)}
            className="relative mx-auto mt-9 max-w-[560px] lg:mx-0"
          >
            {/* «корешок» папки */}
            <span
              className="decor absolute -top-5 left-6 h-7 w-[42%] bg-[#FFE59A]"
              style={{ borderRadius: "1.2rem 1.6rem 0 0" }}
              aria-hidden="true"
            />
            <span className="decor absolute -top-4 left-9 flex gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/90" />
              <span className="h-2 w-2 rounded-full bg-white/90" />
              <span className="h-2 w-2 rounded-full bg-white/90" />
            </span>
            <div
              className="relative bg-white/95 p-5 shadow-[0_24px_50px_-34px_#30234f99] sm:p-6"
              style={{ borderRadius: "0.9rem 2.6rem 2rem 2.6rem / 0.9rem 2.2rem 2rem 2.2rem" }}
            >
            {/* прострочка по краю */}
            <span
              className="decor absolute inset-2 border-2 border-dashed border-violet/25"
              style={{ borderRadius: "0.6rem 2.2rem 1.6rem 2.2rem / 0.6rem 1.8rem 1.6rem 1.8rem" }}
              aria-hidden="true"
            />
            <Sparkle className="decor absolute -right-2 -top-2 h-6 w-6 animate-twinkle" color="#FFD66B" />
            {url ? (
              <div className="relative flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <p className="flex-1 font-bold text-ink-soft">{provider}</p>
                <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  {t.documents.open}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <div className="relative flex items-center gap-4">
                <span className="clip-sun relative grid h-12 w-12 shrink-0 place-items-center bg-lavender text-violet">
                  <Hourglass className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="text-pretty font-extrabold leading-snug text-ink" role="status">
                  {t.documents.empty}
                </p>
              </div>
            )}
            </div>
          </motion.div>
        </div>

        {/* Космический архив */}
        <motion.div
          {...inView(0.3)}
          className="decor relative order-2 mx-auto aspect-[1/0.85] w-full max-w-[min(56vw,26svh,230px)] sm:max-w-[min(320px,34svh)] lg:max-w-[min(100%,calc((100svh-var(--header-h)-180px)*1.15),420px)]"
          aria-hidden="true"
        >
          <Blob kind="sun" fill="none" stroke="#B79CFF" dashed className="absolute inset-x-[4%] inset-y-[-2%] h-[104%] w-[92%] animate-spin-slow" />
          <div
            className="absolute inset-[12%_10%_8%_10%]"
            style={{
              background: "radial-gradient(circle at 40% 35%, #FFFFFF 0%, #E8DDFF 60%, #D5C4FF 100%)",
              borderRadius: "46% 54% 44% 56% / 52% 46% 54% 48%",
            }}
          />
          <Deco src="/images/decorations/open-file-folder.webp" className="left-[22%] top-[18%] w-[56%] animate-float" imgClassName="h-auto w-full drop-shadow-[0_18px_18px_rgba(48,35,79,0.22)]" />
          <Deco src="/images/decorations/card-index-dividers.webp" className="bottom-[6%] left-[8%] w-[26%] -rotate-12 animate-bob" style={{ animationDelay: "-1.5s" }} />
          <Deco src="/images/decorations/rocket.webp" className="right-[2%] top-[2%] w-[22%] animate-rocket" />
          <Deco src="/images/decorations/crescent-moon.webp" className="bottom-[10%] right-[8%] w-[20%] animate-float-slow" />
          <Star className="absolute left-[8%] top-[14%] h-[7%] w-[7%] animate-twinkle" />
          <Star className="absolute right-[30%] bottom-[2%] h-[5%] w-[5%] animate-twinkle" color="#FFB9D9" style={{ animationDelay: "1s" }} />
        </motion.div>
      </div>
    </Section>
  );
}
