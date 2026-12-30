"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ScrollHint() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(true);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY < 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollDown = () => {
    window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollDown}
          aria-label={t("scrollHint")}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ delay: 0.9, duration: 0.5, ease: "easeOut" }}
          className="fixed left-1/2 bottom-24 md:bottom-32 z-[80] -translate-x-1/2 flex flex-col items-center gap-2 rounded-2xl px-3 py-2 text-zinc-700 transition-colors hover:text-zinc-900 active:scale-95"
        >
          <span className="text-[0.62rem] font-bold uppercase tracking-[0.25em] text-zinc-500">
            {t("scrollHint")}
          </span>

          <span className="flex h-9 w-6 items-start justify-center rounded-full border-[1.5px] border-zinc-400/80 bg-white/60 pt-1.5 backdrop-blur-md">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-zinc-900"
              animate={prefersReduced ? undefined : { y: [0, 10, 0], opacity: [1, 0.2, 1] }}
              transition={
                prefersReduced
                  ? undefined
                  : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
              }
            />
          </span>

          <motion.span
            className="flex -mt-1 text-zinc-900"
            animate={prefersReduced ? undefined : { y: [0, 3, 0], opacity: [0.4, 1, 0.4] }}
            transition={
              prefersReduced
                ? undefined
                : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
