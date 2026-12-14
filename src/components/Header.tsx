"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import type { Lang, SectionId } from "@/i18n/translations";
import { WhatsAppIcon } from "./icons";
import { Star } from "./decor/Shapes";

const MENU_RADII = [
  "1.4rem 0.7rem 1.4rem 0.7rem",
  "0.7rem 1.4rem 0.7rem 1.4rem",
  "1.6rem 1.6rem 0.7rem 1.6rem",
  "1.6rem 1.6rem 1.6rem 0.7rem",
  "0.7rem 1.6rem 1.6rem 1.6rem",
  "1.6rem 0.7rem 1.6rem 1.6rem",
];
const MENU_SHAPES = ["clip-sun", "clip-cloud", "clip-heart", "clip-leaf", "clip-flower", "clip-drop"];

export const SECTION_IDS: SectionId[] = ["about", "groups", "food", "gallery", "documents", "contacts"];

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="lg-planet" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#B79CFF" />
          <stop offset="1" stopColor="#7954D1" />
        </radialGradient>
      </defs>
      <ellipse cx="24" cy="26" rx="22" ry="7" fill="none" stroke="#FFD66B" strokeWidth="3" transform="rotate(-18 24 26)" />
      <circle cx="24" cy="24" r="14" fill="url(#lg-planet)" />
      <path d="M30 14a10 10 0 1 0 4 14 8 8 0 1 1-4-14z" fill="#FFD66B" />
      <path d="M12.6 30.2A22 7 -18 0 0 45 17" fill="none" stroke="#FFD66B" strokeWidth="3" strokeLinecap="round" />
      <path d="M40 4l1.2 2.6L44 8l-2.8 1.4L40 12l-1.2-2.6L36 8l2.8-1.4z" fill="#FFB9D9" />
    </svg>
  );
}

export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  const pillId = useId();
  const options: { id: Lang; label: string }[] = [
    { id: "kk", label: "KZ" },
    { id: "ru", label: "RU" },
  ];
  return (
    <div role="group" aria-label={t.header.langSwitch} className={`relative flex rounded-full bg-lavender/80 p-1 ${className}`}>
      {options.map((o) => {
        const active = lang === o.id;
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => setLang(o.id)}
            aria-pressed={active}
            lang={o.id}
            className={`relative z-10 h-9 min-w-11 rounded-full px-3 text-sm font-extrabold transition-colors ${
              active ? "text-white" : "text-ink-soft hover:text-violet"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill-${pillId}`}
                className="absolute inset-0 -z-10 rounded-full bg-violet shadow-[0_6px_14px_-6px_#7954d1]"
                transition={{ type: "spring", stiffness: 500, damping: 34 }}
              />
            )}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Header() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Подсветка активного раздела
  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id as SectionId);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const hero = document.getElementById("top");
    const heroIo = new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), { rootMargin: "-45% 0px -50% 0px" });
    if (hero) heroIo.observe(hero);
    return () => {
      io.disconnect();
      heroIo.disconnect();
    };
  }, []);

  // Мобильное меню: блокировка прокрутки, Escape, фокус
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    document.body.dataset.menuOpen = "true";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const first = menuRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    return () => {
      document.body.style.overflow = "";
      delete document.body.dataset.menuOpen;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toTop = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", window.location.pathname);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[var(--header-h)]">
      {/* Фон шапки — отдельным слоем: backdrop-filter на самом <header> сделал бы его
          контейнером для position:fixed, и затемнение под мобильным меню схлопывалось бы. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 transition-[background-color,box-shadow] duration-300 ${
          scrolled || open ? "bg-white/85 shadow-[0_10px_30px_-18px_#30234f66] backdrop-blur-xl" : "bg-white/40 backdrop-blur-md"
        }`}
      />
      <div className="container-x flex h-full items-center justify-between gap-3">
        <a href="#top" onClick={toTop} aria-label={t.header.toTop} className="group flex min-w-0 items-center gap-2.5 rounded-2xl">
          <LogoMark className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:rotate-[20deg] lg:h-12 lg:w-12" />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="text-[1.15rem] font-black tracking-tight text-ink lg:text-[1.35rem]">{site.brand}</span>
            <span className="mt-1 truncate text-[0.7rem] font-bold text-ink-soft lg:text-xs">{t.org.short}</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`relative block rounded-full px-3.5 py-2 text-[0.95rem] font-bold transition-colors ${
                    active === id ? "text-violet" : "text-ink hover:text-violet"
                  }`}
                >
                  {t.nav[id]}
                  {active === id && (
                    <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 -ml-1 block">
                      <Star className="h-2.5 w-2.5" />
                    </motion.span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch className="max-[359px]:hidden" />
          <a
            href={site.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa hidden !min-h-11 !px-4 md:inline-flex"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>{t.header.whatsapp}</span>
          </a>
          <button
            ref={burgerRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.header.menuClose : t.header.menuOpen}
            className="grid h-11 w-11 place-items-center rounded-full bg-violet text-white shadow-[0_8px_18px_-8px_#7954d1] xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 top-[var(--header-h)] -z-10 bg-ink/25 backdrop-blur-sm xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="panel"
              id="mobile-menu"
              ref={menuRef}
              role="dialog"
              aria-modal="true"
              aria-label={t.header.menu}
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              className="absolute inset-x-3 top-[calc(var(--header-h)+8px)] max-h-[calc(100dvh-var(--header-h)-24px)] origin-top overflow-y-auto rounded-[2rem] bg-white p-4 shadow-[0_30px_60px_-20px_#30234f80] xl:hidden sm:left-auto sm:w-[380px]"
            >
              <div className="decor absolute -right-4 -top-4 h-24 w-24 rounded-full bg-lavender/70" aria-hidden="true" />
              <div className="decor absolute right-6 top-5" aria-hidden="true">
                <Star className="h-5 w-5 animate-twinkle" />
              </div>
              <nav aria-label={t.header.menu} className="relative">
                <ul className="grid grid-cols-2 gap-2">
                  {SECTION_IDS.map((id, i) => (
                    <motion.li
                      key={id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * i + 0.05 }}
                    >
                      <a
                        href={`#${id}`}
                        onClick={() => setOpen(false)}
                        className={`flex min-h-14 items-center gap-2.5 px-4 py-3 text-base font-extrabold transition-colors ${
                          active === id ? "bg-violet text-white" : "bg-cloud text-ink hover:bg-lavender"
                        }`}
                        style={{ borderRadius: MENU_RADII[i % MENU_RADII.length] }}
                      >
                        <span
                          className={`h-4 w-4 shrink-0 ${MENU_SHAPES[i % MENU_SHAPES.length]}`}
                          style={{ background: ["#FFD66B", "#A5D8FF", "#FFB9D9", "#8EDDB2", "#B79CFF", "#FFC24D"][i] }}
                        />
                        {t.nav[id]}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="relative mt-4 flex items-center justify-between gap-3">
                <LangSwitch />
                <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="btn btn-wa flex-1">
                  <WhatsAppIcon className="h-5 w-5" />
                  {t.header.whatsapp}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
