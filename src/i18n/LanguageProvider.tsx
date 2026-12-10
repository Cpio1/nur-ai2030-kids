"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_LANG, LANGS, translations, type Dictionary, type Lang } from "./translations";

const STORAGE_KEY = "nur-ai2030-lang";

type Ctx = { lang: Lang; t: Dictionary; setLang: (l: Lang) => void; switching: boolean };

const LanguageContext = createContext<Ctx | null>(null);

/**
 * Язык выбирается только пользователем: по умолчанию казахский,
 * язык браузера НЕ учитывается. Выбор хранится в localStorage.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  const [switching, setSwitching] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved && LANGS.includes(saved) && saved !== DEFAULT_LANG) setLangState(saved);
    } catch {
      /* localStorage недоступен — остаёмся на языке по умолчанию */
    }
  }, []);

  useEffect(() => {
    // класс lang-pending ставится inline-скриптом только если сохранён не казахский язык
    if (lang !== DEFAULT_LANG) requestAnimationFrame(() => document.documentElement.classList.remove("lang-pending"));
    document.documentElement.lang = lang;
    document.title = translations[lang].meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", translations[lang].meta.description);
  }, [lang]);

  const setLang = useCallback(
    (next: Lang) => {
      if (next === lang) return;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {}
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        setLangState(next);
        return;
      }
      setSwitching(true);
      window.setTimeout(() => {
        setLangState(next);
        setSwitching(false);
      }, 160);
    },
    [lang],
  );

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], setLang, switching }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
