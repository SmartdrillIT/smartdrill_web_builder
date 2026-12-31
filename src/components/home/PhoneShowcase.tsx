"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Battery, ScanFace, CircuitBoard, DatabaseBackup, RefreshCw } from "lucide-react";

import PhoneModel from "./PhoneModel";
import InfoLabel from "./InfoLabel";
import PhoneScrollVideo from "./PhoneScrollVideo";
import { useLanguage } from "@/context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

// El diseño SVG original del teléfono queda deshabilitado por el momento.
// Cambia esta bandera a `true` para volver a activarlo sin tocar su código.
const ENABLE_SVG_PHONE_SHOWCASE = false;

const LABEL_META = [
  { align: "left" as const, icon: ScanFace, className: "top-[-6%] left-[2%] md:top-[0%] md:-left-[92%] lg:-left-[105%]" },
  { align: "left" as const, icon: CircuitBoard, className: "top-[34%] left-0 md:top-[24%] md:-left-[98%] lg:-left-[112%]" },
  { align: "left" as const, icon: Cpu, className: "top-[52%] right-0 md:top-[46%] md:right-auto md:-left-[98%] lg:-left-[112%]" },
  { align: "left" as const, icon: DatabaseBackup, className: "bottom-[4%] left-[2%] md:bottom-[-2%] md:-left-[92%] lg:-left-[105%]" },
  { align: "right" as const, icon: Battery, className: "top-[12%] right-[2%] md:top-[36%] md:-right-[92%] lg:-right-[105%]" },
  { align: "right" as const, icon: RefreshCw, className: "bottom-[-12%] right-[2%] md:bottom-[0%] md:-right-[92%] lg:-right-[105%]" },
];

export default function PhoneShowcase() {
  if (!ENABLE_SVG_PHONE_SHOWCASE) {
    return <PhoneScrollVideo />;
  }
  return <SvgPhoneShowcase />;
}

function SvgPhoneShowcase() {
  const { t } = useLanguage();
  const copy = t("showcase");
  const sectionRef = useRef<HTMLDivElement>(null);
  // 1. Añadimos un ref para el contenedor que hace el efecto "sticky"
  const contentRef = useRef<HTMLDivElement>(null); 
  const [isDestroyed, setIsDestroyed] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const mm = gsap.matchMedia();

    mm.add({
      isMobile: "(max-width: 768px)",
      isDesktop: "(min-width: 769px)"
    }, (context) => {
      // @ts-expect-error gsap MatchMedia no tipa `conditions`
      const { isMobile } = context.conditions;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1, 
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setIsDestroyed(self.progress >= 0.9);
          },
        },
        defaults: { duration: 1, ease: "power2.inOut" },
      });

      // 3. ANIMACIÓN 3D OPTIMIZADA
      tl.fromTo(".phone-pivot",
        { rotateY: -30, rotateX: 45, rotateZ: -10, scale: isMobile ? 0.8 : 0.9 },
        { rotateY: 40, rotateX: 5, rotateZ: 0, scale: isMobile ? 0.9 : 1.1, duration: 3 }
      )
      // Explosión de capas
      .fromTo(".layer-screen", { translateZ: "1.25rem" }, { translateZ: isMobile ? "9.375rem" : "17.5rem", rotateX: -5 }, "<")
      .fromTo(".layer-board", { translateZ: "0.625rem" }, { translateZ: isMobile ? "6.25rem" : "11.25rem", translateX: isMobile ? "-2.5rem" : "-4.375rem", translateY: "-2.5rem", rotateZ: -15 }, "<")
      .fromTo(".layer-battery", { translateZ: "0.3125rem" }, { translateZ: isMobile ? "4.375rem" : "8.125rem", translateX: isMobile ? "2.5rem" : "3.75rem", rotateZ: 10 }, "<")
      .fromTo(".layer-back", { translateZ: "-1.25rem" }, { translateZ: isMobile ? "-6.25rem" : "-11.25rem" }, "<")
      
      // 4. EFECTO DE PANTALLA
      .to(".lock-screen", { opacity: 0, scale: 1.05, duration: 0.5 }, "<+=0.1")
      .fromTo(".home-screen", { opacity: 0 }, { opacity: 1, duration: 0.5 }, "<")

      // 5. ENTRADA DE ETIQUETAS
      tl.fromTo(".label-container", 
        { opacity: 0, scale: 0.8, y: 20 }, 
        { opacity: 1, scale: isMobile ? 0.65 : 1, y: 0, stagger: 0.1, duration: 1.5, ease: "back.out(1.4)" }, 
        1.5 
      );
    });

    return () => mm.revert();
  }, []);

  return (
    // CAMBIO AQUÍ: Agregamos dark:bg-[#050505] y dark:text-[#f0f0f0]
    <div ref={sectionRef} className="relative h-[600vh] bg-white text-gray-900 overflow-clip font-sans transition-colors duration-300 w-full max-w-full">
      <h2 className="sr-only">{copy.srTitle}</h2>
      {/* Fuentes Syncopate/Space Mono: cargadas globalmente vía next/font en el layout */}

      {/* 6. Contenedor Sticky */}
      <div 
        ref={contentRef} 
        className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden" 
        style={{ perspective: "2000px" }}
      >
        
        {/* FONDO: SERVICIO TÉCNICO (decorativo). Texto en pseudo-elemento para que no cuente como LCP. */}
        <div aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 opacity-5 flex flex-col justify-between py-10">
          <div
            data-text={copy.bgA}
            className="before:block before:content-[attr(data-text)] before:text-center before:font-display before:font-bold before:text-[12vw] before:leading-none"
            style={{ color: isDestroyed ? "#EF4444" : "inherit", transition: "color 0.3s ease" }}
          />
          <div
            data-text={copy.bgB}
            className="before:block before:content-[attr(data-text)] before:text-center before:font-display before:font-bold before:text-[12vw] before:leading-none"
            style={{ color: isDestroyed ? "#EF4444" : "inherit", transition: "color 0.3s ease" }}
          />
        </div>

        {/* CONTENEDOR TELÉFONO */}
        <div className="relative z-10 w-[70vw] md:w-[50vw] max-w-[20rem] aspect-[9/18] will-change-transform">
          <PhoneModel isDestroyed={isDestroyed} p={0} />

          {/* ETIQUETAS */}
          {copy.items.map((item: { title: string; subtitle: string; tech: string; quality: string }, i: number) => {
            const meta = LABEL_META[i];
            const Icon = meta.icon;
            return (
              <div key={item.title} className={`label-container opacity-0 absolute z-50 ${meta.className}`}>
                <InfoLabel
                  align={meta.align}
                  icon={<Icon size="1.5rem" />}
                  title={item.title}
                  subtitle={item.subtitle}
                  tech={item.tech}
                  quality={item.quality}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}