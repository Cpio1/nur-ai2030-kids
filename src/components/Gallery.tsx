"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { createPortal } from "react-dom";
import { useLang } from "@/i18n/LanguageProvider";
import { asset } from "@/lib/asset";
import { Deco, Img } from "./decor/Img";
import { Blob, CssPlanet, Dots, Nebula, Sparkle, Star, StarField } from "./decor/Shapes";
import { Heading, Section, inView } from "./Section";

const STARS = [
  { x: "6%", y: "16%", s: 12, c: "#7954D1", d: 0.4, kind: "sparkle" as const },
  { x: "92%", y: "12%", s: 14, c: "#FFD66B", d: 1.2 },
  { x: "14%", y: "82%", s: 10, c: "#A5D8FF", d: 2 },
  { x: "86%", y: "76%", s: 6, c: "#FF8FC0", d: 0.8, kind: "dot" as const },
  { x: "50%", y: "4%", s: 6, c: "#7954D1", d: 1.6, kind: "dot" as const },
];

/** Миниатюры галереи по очереди получают разные рамки */
const THUMB_SHAPES = ["clip-blobA", "clip-flower", "clip-drop", "clip-cloud", "clip-blobB", "clip-heart", "clip-sun", "clip-blobC"];

/** Обработка свайпа (pointer events — работает и с мышью, и с касанием). */
function useSwipe(onPrev: () => void, onNext: () => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const moved = useRef(false);
  return {
    moved,
    handlers: {
      onPointerDown: (e: RPointerEvent) => {
        start.current = { x: e.clientX, y: e.clientY };
        moved.current = false;
      },
      onPointerUp: (e: RPointerEvent) => {
        if (!start.current) return;
        const dx = e.clientX - start.current.x;
        const dy = e.clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          moved.current = true;
          if (dx > 0) onPrev();
          else onNext();
        }
      },
      onPointerCancel: () => {
        start.current = null;
      },
    },
  };
}

function ArrowBtn({ dir, label, onClick, className = "" }: { dir: "prev" | "next"; label: string; onClick: () => void; className?: string }) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={label}
      className={`grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-[0_8px_20px_-10px_#30234f] backdrop-blur transition hover:scale-105 hover:bg-white ${className}`}
    >
      <Icon className="h-6 w-6" />
    </button>
  );
}

function Lightbox({
  photos,
  index,
  setIndex,
  onClose,
}: {
  photos: string[];
  index: number;
  setIndex: (i: number) => void;
  onClose: () => void;
}) {
  const { t } = useLang();
  const n = photos.length;
  const prev = useCallback(() => setIndex((index - 1 + n) % n), [index, n, setIndex]);
  const next = useCallback(() => setIndex((index + 1) % n), [index, n, setIndex]);
  const { handlers } = useSwipe(prev, next);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    document.body.dataset.lightbox = "true";
    return () => {
      document.body.style.overflow = "";
      delete document.body.dataset.lightbox;
      prevFocus?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Tab") {
        // простая ловушка фокуса внутри окна
        const root = document.getElementById("lightbox");
        const items = root?.querySelectorAll<HTMLElement>("button");
        if (!items || items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  return (
    <motion.div
      id="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${t.gallery.photo} ${index + 1} ${t.gallery.of} ${n}`}
      className="fixed inset-0 z-[80] flex flex-col bg-[#1d1433]/95 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))]" onClick={(e) => e.stopPropagation()}>
        <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-extrabold text-white" aria-live="polite">
          {index + 1} {t.gallery.of} {n}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.gallery.close}
          className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-2 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-16" {...handlers}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={photos[index]}
            src={asset(photos[index])}
            alt={`${t.gallery.photo} ${index + 1}`}
            className="max-h-full max-w-full select-none rounded-xl object-contain"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            draggable={false}
            onClick={(e) => e.stopPropagation()}
          />
        </AnimatePresence>
        {n > 1 && (
          <>
            <ArrowBtn dir="prev" label={t.gallery.prev} onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 sm:left-4" />
            <ArrowBtn dir="next" label={t.gallery.next} onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 sm:right-4" />
          </>
        )}
      </div>
    </motion.div>
  );
}

function EmptyState() {
  const { t } = useLang();
  return (
    <motion.div
      {...inView(0.4)}
      className="scallop-top relative mx-auto mt-8 grid max-w-[860px] items-center gap-4 bg-white/90 p-6 text-center shadow-[0_30px_60px_-36px_#30234f80] sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-9 sm:text-left"
      style={{ borderRadius: "2.5rem 4rem 2.5rem 4rem / 2.5rem 3rem 2.5rem 3rem", ["--scallop" as string]: "#FFFFFFe6" }}
    >
      <div className="decor relative mx-auto h-32 w-32 sm:h-40 sm:w-40" aria-hidden="true">
        <Blob kind="flower" fill="#FFD9EA" className="absolute inset-0 h-full w-full animate-spin-slow" />
        <div className="clip-blobA absolute inset-[14%]" style={{ background: "radial-gradient(circle at 32% 28%, #FFF1F7, #FFB9D9 60%, #F592C0)" }} />
        <div className="absolute inset-[22%] animate-bob">
          <Img src="/images/decorations/camera-with-flash.webp" className="h-full w-full object-contain" />
        </div>
        <Star className="absolute -right-1 top-2 h-6 w-6 animate-twinkle" />
        <Sparkle className="absolute bottom-3 left-0 h-5 w-5 animate-twinkle" color="#A5D8FF" />
        <Deco src="/images/decorations/cloud.webp" className="-left-5 -top-3 w-12 animate-drift" />
      </div>
      <div>
        <p className="text-balance text-xl font-black leading-tight text-ink sm:text-2xl">{t.gallery.emptyTitle}</p>
        <p className="text-pretty mt-2 font-semibold text-ink-soft">{t.gallery.emptyText}</p>
        {/* «плёнка» из будущих кадров */}
        <div className="decor mt-5 flex justify-center gap-2.5 sm:justify-start" aria-hidden="true">
          {(["heart", "cloud", "sun", "drop"] as const).map((k, i) => (
            <span key={k} className="relative grid h-12 w-12 place-items-center sm:h-14 sm:w-14" style={{ transform: `rotate(${[-6, 4, -3, 6][i]}deg)` }}>
              <Blob kind={k} fill={["#FFB9D9", "#A5D8FF", "#FFD66B", "#C9B5FF"][i]} className="absolute inset-0 h-full w-full" />
              <Star className="relative h-4 w-4 opacity-90" color="#fff" />
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Gallery({ photos }: { photos: string[] }) {
  const { t } = useLang();
  const [index, setIndexState] = useState(0);
  const [open, setOpen] = useState(false);
  const n = photos.length;
  const stripRef = useRef<HTMLUListElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const setIndex = useCallback((i: number) => setIndexState(i), []);
  const prev = useCallback(() => setIndexState((i) => (i - 1 + n) % n), [n]);
  const next = useCallback(() => setIndexState((i) => (i + 1) % n), [n]);
  const { handlers, moved } = useSwipe(prev, next);

  // держим активную миниатюру в поле зрения (только внутри ленты, без прокрутки страницы)
  useEffect(() => {
    const strip = stripRef.current;
    const el = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !el) return;
    const left = el.offsetLeft - strip.clientWidth / 2 + el.clientWidth / 2;
    strip.scrollTo({ left, behavior: "smooth" });
  }, [index]);

  return (
    <Section id="gallery" bg="#FFF0F7" nextBg="#F3EDFF" wave={1}>
      <StarField stars={STARS} />
      <Nebula className="-right-20 top-1/4 h-72 w-72" color="#E8DDFF" />
      <CssPlanet size={70} from="#E8F5FF" to="#A5D8FF" ring="#FFD66B" className="left-[4%] top-[12%] hidden animate-float-slow lg:block" />
      <Deco src="/images/decorations/rainbow.webp" className="bottom-[14%] right-[4%] hidden w-16 animate-bob lg:block" />
      <Blob kind="heart" fill="#FFB9D9" className="absolute left-[8%] bottom-[18%] -z-10 w-8 -rotate-12 opacity-60 animate-bob" />
      <Blob kind="heart" fill="#C9B5FF" className="absolute right-[10%] top-[10%] -z-10 w-5 rotate-12 opacity-60" />
      <Blob kind="cloud" fill="#FFFFFF" className="absolute left-[30%] top-[6%] -z-10 hidden w-24 opacity-70 animate-drift md:block" />
      <Dots className="absolute bottom-[8%] left-[40%] -z-10 hidden w-24 opacity-60 md:block" />

      <div className="container-x">
        <Heading id="gallery" eyebrow={t.gallery.eyebrow} title={t.gallery.title} lead={t.gallery.lead} align="center" color="#D6588F" squiggle="#C9B5FF" />

        {n === 0 ? (
          <EmptyState />
        ) : (
          <motion.div
            {...inView(0.2)}
            className="mx-auto mt-5 max-w-[980px]"
          >
            {/* Основной просмотр: органическая рамка с пунктирной «тенью» */}
            <div className="relative">
            <div
              className="decor absolute inset-0 translate-x-2 translate-y-2 rotate-[1.2deg] border-2 border-dashed border-[#D6588F]/40 sm:translate-x-3 sm:translate-y-3"
              style={{ borderRadius: "3.2rem 1.6rem 3.6rem 2rem / 2.4rem 3.4rem 2rem 3rem" }}
              aria-hidden="true"
            />
            <Blob kind="flower" fill="#FFD66B" className="absolute -left-3 -top-3 z-10 w-9 animate-spin-slow sm:w-11" />
            <Blob kind="heart" fill="#FF8FC0" className="absolute -bottom-2 -right-2 z-10 w-7 rotate-12 sm:w-9" />
            <div
              className="group relative h-[clamp(220px,calc(100svh-var(--header-h)-380px),560px)] touch-pan-y overflow-hidden bg-white shadow-[0_30px_60px_-36px_#30234f99]"
              style={{ borderRadius: "3.2rem 1.6rem 3.6rem 2rem / 2.4rem 3.4rem 2rem 3rem" }}
              {...handlers}
            >
              {/* размытая подложка для вертикальных и горизонтальных кадров */}
              <div
                className="decor absolute inset-0 scale-110 bg-cover bg-center opacity-50 blur-2xl"
                style={{ backgroundImage: `url("${asset(photos[index])}")` }}
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => {
                  if (moved.current) return;
                  setOpen(true);
                }}
                aria-label={`${t.gallery.open}: ${index + 1} ${t.gallery.of} ${n}`}
                className="relative block h-full w-full cursor-zoom-in"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={photos[index]}
                    src={asset(photos[index])}
                    alt={`${t.gallery.photo} ${index + 1}`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-contain"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  />
                </AnimatePresence>
              </button>

              {n > 1 && (
                <>
                  <ArrowBtn dir="prev" label={t.gallery.prev} onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2" />
                  <ArrowBtn dir="next" label={t.gallery.next} onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2" />
                </>
              )}
              <span className="pointer-events-none absolute left-6 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-extrabold text-ink" aria-live="polite">
                {index + 1} {t.gallery.of} {n}
              </span>
              <span className="pointer-events-none absolute right-6 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink" aria-hidden="true">
                <Expand className="h-4 w-4" />
              </span>
            </div>
            </div>

            {/* Лента миниатюр */}
            {n > 1 && (
              <ul
                ref={stripRef}
                aria-label={t.gallery.thumbs}
                className="mt-4 flex snap-x gap-2.5 [&>li:first-child]:ms-auto [&>li:last-child]:me-auto overflow-x-auto px-2 py-2.5 [scrollbar-width:thin]"
              >
                {photos.map((src, i) => (
                  <li key={src} className="shrink-0 snap-center">
                    <button
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`${t.gallery.photo} ${i + 1}`}
                      aria-current={i === index ? "true" : undefined}
                      className={`relative block h-14 w-14 rounded-full transition sm:h-16 sm:w-16 ${
                        i === index ? "scale-110" : "opacity-65 hover:opacity-100"
                      }`}
                    >
                      <span className={`block h-full w-full ${THUMB_SHAPES[i % THUMB_SHAPES.length]}`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={asset(src)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" draggable={false} />
                      </span>
                      {i === index && <Star className="absolute -bottom-1 left-1/2 h-4 w-4 -translate-x-1/2" color="#7954D1" />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && n > 0 && <Lightbox photos={photos} index={index} setIndex={setIndex} onClose={() => setOpen(false)} />}
          </AnimatePresence>,
          document.body,
        )}
    </Section>
  );
}
