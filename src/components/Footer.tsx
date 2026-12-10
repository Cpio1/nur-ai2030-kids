"use client";

import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { LogoMark, SECTION_IDS } from "./Header";
import { InstagramIcon, WhatsAppIcon } from "./icons";
import { Star } from "./decor/Shapes";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative isolate bg-[#F3EDFF] pb-24 pt-6 text-ink sm:pb-10">
      <div className="stardust decor absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div className="container-x flex flex-col items-center gap-5 text-center lg:flex-row lg:justify-between lg:text-left">
        <div className="flex items-center gap-3">
          <LogoMark className="h-11 w-11" />
          <div className="leading-tight">
            <p className="text-lg font-black">{site.brand}</p>
            <p className="text-sm font-bold text-ink-soft">{t.org.name}</p>
          </div>
        </div>
        <nav aria-label={t.header.menu}>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-sm font-bold">
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:text-violet">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex gap-2">
          <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#1FAF55] shadow-sm hover:scale-105">
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#DD2A7B] shadow-sm hover:scale-105">
            <InstagramIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
      <div className="container-x mt-5 flex flex-col items-center gap-1 border-t border-violet/15 pt-4 text-center text-xs font-semibold text-ink-soft sm:flex-row sm:justify-between">
        <p className="flex items-center gap-1.5">
          <Star className="h-3.5 w-3.5" />© {new Date().getFullYear()} {t.org.name}. {t.footer.rights}
        </p>
        <p>{t.footer.credits}</p>
      </div>
    </footer>
  );
}
