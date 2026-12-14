"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { useLang } from "@/i18n/LanguageProvider";
import { WhatsAppIcon } from "./icons";
import { Sparkle, Star } from "./decor/Shapes";

/**
 * Плавающая кнопка WhatsApp — «космическая капсула-планета».
 * Появляется после первого экрана, скрывается при открытом меню/галерее
 * в разделе «Байланыс» и рядом с подвалом, чтобы ничего не перекрывать.
 */
export function FloatingWhatsApp() {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const nearBottom = window.innerHeight + y > document.documentElement.scrollHeight - 140;
      // в разделе «Байланыс» уже есть кнопка WhatsApp — плавающая не перекрывает его кнопки
      const contacts = document.getElementById("contacts")?.getBoundingClientRect();
      const inContacts = !!contacts && contacts.top < window.innerHeight * 0.75 && contacts.bottom > 0;
      setVisible(y > window.innerHeight * 0.5 && !nearBottom && !inContacts);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const mo = new MutationObserver(() => {
      const b = document.body.dataset;
      setBlocked(b.menuOpen === "true" || b.lightbox === "true");
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ["data-menu-open", "data-lightbox"] });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      mo.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && !blocked && (
        <motion.a
          key="wa-fab"
          href={site.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.whatsappFab}
          title={t.whatsappFab}
          initial={{ opacity: 0, scale: 0.4, y: 40, rotate: -30 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.4, y: 40 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          whileHover={{ scale: 1.08, rotate: -6 }}
          whileTap={{ scale: 0.94 }}
          className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(0.9rem,env(safe-area-inset-right))] z-40 grid h-12 w-12 place-items-center sm:h-16 sm:w-16"
        >
          {/* пульсация */}
          <span className="absolute inset-0 rounded-full bg-wa/50 animate-ping-soft" aria-hidden="true" />
          {/* кольцо планеты */}
          <span
            className="absolute left-1/2 top-1/2 h-[34%] w-[150%] -translate-x-1/2 -translate-y-1/2 -rotate-[20deg] rounded-[50%] border-[3px] border-sun"
            aria-hidden="true"
          />
          <span
            className="planet relative grid h-full w-full place-items-center text-white"
            style={{ background: "radial-gradient(circle at 32% 28%, #7BF1A8 0%, #25D366 55%, #129C4A 100%)" }}
          >
            <WhatsAppIcon className="h-6 w-6 drop-shadow sm:h-8 sm:w-8" />
          </span>
          <span
            className="absolute left-1/2 top-1/2 h-[34%] w-[150%] -translate-x-1/2 -translate-y-1/2 -rotate-[20deg] rounded-[50%] border-[3px] border-transparent border-b-sun"
            aria-hidden="true"
          />
          <Star className="absolute -right-1 -top-1 h-4 w-4 animate-twinkle" />
          <Sparkle className="absolute -left-2 bottom-0 h-3 w-3 animate-twinkle" color="#7954D1" style={{ animationDelay: "1s" }} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
