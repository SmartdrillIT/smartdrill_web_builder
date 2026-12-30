"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import PortfolioGallery from "@/components/gallery/PortfolioGallery";
import { GALLERY_PROJECTS } from "@/components/gallery/projects";

gsap.registerPlugin(ScrollTrigger);

export default function EditorialIntro() {
  const { t } = useLanguage();
  const copy = t("editorial");
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const howRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!heroRef.current) return;

      const scrollTrigger = {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        invalidateOnRefresh: true,
      };

      gsap.fromTo(
        ".hero-phone",
        { rotate: 8, y: 24, scale: 1, transformOrigin: "50% 100%" },
        { rotate: 0, y: -20, scale: 0.92, ease: "none", scrollTrigger }
      );

      gsap.fromTo(
        ".hero-copy",
        { y: 0, opacity: 1 },
        { y: -48, opacity: 0.25, ease: "none", scrollTrigger }
      );

      gsap.fromTo(
        ".hero-cta",
        { opacity: 1, y: 0 },
        { opacity: 0, y: 16, ease: "none", scrollTrigger: { ...scrollTrigger, end: "+=30%" } }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    // La sección 2 se mide después de montar fuentes/imágenes para recalcular el sticky.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      {/* HERO sticky */}
      <section
        ref={heroRef}
        className="sticky top-0 z-10 h-svh overflow-hidden bg-[#f5f5f5] text-zinc-900"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(255,255,255,0.9),transparent_55%)]" />

        {/* Imagen anclada al borde inferior del hero (el corte queda pegado abajo) */}
        <div className="pointer-events-none absolute inset-0 z-0 flex items-end justify-center overflow-hidden md:justify-end md:pr-[4%] lg:pr-[6%]">
          <div className="pointer-events-none absolute bottom-[22%] right-[8%] h-[45%] w-[55%] rounded-full bg-zinc-900/5 blur-3xl" />
          <Image
            src="/images/hero/hand-iphone.png"
            alt={copy.imgAlt}
            width={1200}
            height={1673}
            priority
            sizes="(max-width: 768px) 90vw, 45vw"
            className="hero-phone relative z-10 -mb-14 h-[54svh] w-auto max-w-none shrink-0 select-none object-contain object-bottom drop-shadow-2xl md:-mb-20 md:h-[92svh]"
            style={{ transform: "rotate(8deg) translateY(1rem)" }}
          />
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-start px-6 pb-28 pt-24 md:flex-row md:items-center md:justify-between md:pb-24 md:pt-28">
          {/* Copy */}
          <div className="hero-copy mx-auto max-w-xl text-center md:mx-0 md:max-w-[48%] md:text-left">

            <h1 className="mt-5 text-[clamp(2.4rem,7.2vw,5.6rem)] font-bold leading-[0.94] tracking-[-0.045em] text-zinc-900">
              {copy.titleA}
              <br />
              {copy.titleB}
              <br />
              <span className="font-serif font-normal italic tracking-[-0.02em]">{copy.titleC}</span>
            </h1>

            <p className="mx-auto mt-5 max-w-md text-[0.95rem] leading-relaxed text-zinc-600 md:mx-0 md:text-base">
              {copy.desc}
            </p>
          </div>
        </div>

        {/* Botón píldora flotante centrado */}
        <div className="hero-cta pointer-events-none absolute inset-x-0 bottom-[6.5rem] z-20 flex justify-center px-4 md:bottom-[7.5rem]">
          <button
            type="button"
            onClick={() => howRef.current?.scrollIntoView({ behavior: "smooth" })}
            className="pointer-events-auto flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.5)] transition-transform hover:scale-105 active:scale-95"
          >
            {copy.scrollCta}
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </button>
        </div>
      </section>

      {/* SECCIÓN 2 — Portafolio 3D en arco cóncavo */}
      <section
        ref={howRef}
        aria-labelledby="gallery-title"
        className="relative z-20 w-full overflow-hidden bg-[#ECEBE6] text-zinc-900"
      >
        <PortfolioGallery projects={GALLERY_PROJECTS} />
      </section>
    </div>
  );
}
