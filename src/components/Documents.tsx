"use client";

import { motion } from "framer-motion";
import { ExternalLink, Hourglass } from "lucide-react";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { Img } from "./decor/Img";
import { Nebula, Orbit, Sparkle, Star, StarField } from "./decor/Shapes";
import { Heading, Section, reveal } from "./Section";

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

      <div className="container-x grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="order-2 lg:order-1">
          <Heading id="documents" eyebrow={t.documents.eyebrow} title={t.documents.title} lead={t.documents.lead} />

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            className="relative mx-auto mt-6 max-w-[560px] rounded-[2rem_2.75rem_2rem_2.75rem] border-2 border-dashed border-violet/35 bg-white/90 p-5 shadow-[0_24px_50px_-34px_#30234f99] sm:p-6 lg:mx-0"
          >
            <Sparkle className="decor absolute -right-2 -top-2 h-6 w-6 animate-twinkle" color="#FFD66B" />
            {url ? (
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <p className="flex-1 font-bold text-ink-soft">{provider}</p>
                <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  {t.documents.open}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lavender text-violet">
                  <Hourglass className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="text-pretty font-extrabold leading-snug text-ink" role="status">
                  {t.documents.empty}
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Космический архив */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="decor relative order-1 mx-auto aspect-[1/0.85] w-full max-w-[min(66vw,32svh,300px)] sm:max-w-[min(360px,38svh)] lg:order-2 lg:max-w-[min(100%,calc((100svh-var(--header-h)-160px)*1.15),460px)]"
          aria-hidden="true"
        >
          <Orbit className="inset-x-[2%] inset-y-[4%] animate-spin-slower" />
          <div
            className="absolute inset-[12%_10%_8%_10%]"
            style={{
              background: "radial-gradient(circle at 40% 35%, #FFFFFF 0%, #E8DDFF 60%, #D5C4FF 100%)",
              borderRadius: "46% 54% 44% 56% / 52% 46% 54% 48%",
            }}
          />
          <div className="absolute left-[22%] top-[18%] w-[56%] animate-float">
            <Img src="/images/decorations/open-file-folder.png" alt="" width={256} height={256} className="h-auto w-full drop-shadow-[0_18px_18px_rgba(48,35,79,0.22)]" />
          </div>
          <div className="absolute bottom-[6%] left-[8%] w-[26%] -rotate-12 animate-bob" style={{ animationDelay: "-1.5s" }}>
            <Img src="/images/decorations/card-index-dividers.png" width={256} height={256} className="h-auto w-full" />
          </div>
          <div className="absolute right-[2%] top-[2%] w-[22%] animate-rocket">
            <Img src="/images/decorations/rocket.png" width={256} height={256} className="h-auto w-full" />
          </div>
          <div className="absolute bottom-[10%] right-[8%] w-[20%] animate-float-slow">
            <Img src="/images/decorations/crescent-moon.png" width={256} height={256} className="h-auto w-full" />
          </div>
          <Star className="absolute left-[8%] top-[14%] h-[7%] w-[7%] animate-twinkle" />
          <Star className="absolute right-[30%] bottom-[2%] h-[5%] w-[5%] animate-twinkle" color="#FFB9D9" style={{ animationDelay: "1s" }} />
        </motion.div>
      </div>
    </Section>
  );
}
