"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Battery, Zap, ScanFace, FileCode2 } from "lucide-react";

import PhoneModel from "./PhoneModel";
import InfoLabel from "./InfoLabel";

gsap.registerPlugin(ScrollTrigger);

export default function PhoneShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  // 1. Añadimos un ref para el contenedor que hace el efecto "sticky"
  const contentRef = useRef<HTMLDivElement>(null); 
  const [isDestroyed, setIsDestroyed] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    // 2. ANIMACIÓN DE ENTRADA (Fade in)
    gsap.to(contentRef.current, { 
      opacity: 1, 
      duration: 1.5, 
      ease: "power2.inOut" 
    });

    let mm = gsap.matchMedia();

    mm.add({
      isMobile: "(max-width: 768px)",
      isDesktop: "(min-width: 769px)"
    }, (context) => {
      // @ts-ignore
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
      .fromTo(".layer-screen", { translateZ: 20 }, { translateZ: isMobile ? 150 : 280, rotateX: -5 }, "<")
      .fromTo(".layer-board", { translateZ: 10 }, { translateZ: isMobile ? 100 : 180, translateX: isMobile ? -40 : -70, translateY: -40, rotateZ: -15 }, "<")
      .fromTo(".layer-battery", { translateZ: 5 }, { translateZ: isMobile ? 70 : 130, translateX: isMobile ? 40 : 60, rotateZ: 10 }, "<")
      .fromTo(".layer-back", { translateZ: -20 }, { translateZ: isMobile ? -100 : -180 }, "<")
      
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
    <div ref={sectionRef} className="relative h-[600vh] bg-white dark:bg-[#050505] text-gray-900 dark:text-[#f0f0f0] overflow-clip font-sans transition-colors duration-300">
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Syncopate:wght@400;700&family=Space+Mono&display=swap");
        .font-display { font-family: "Syncopate", sans-serif; }
        .font-tech { font-family: "Space Mono", monospace; }
      `}</style>

      {/* 6. Contenedor Sticky */}
      <div 
        ref={contentRef} 
        className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden opacity-0" 
        style={{ perspective: "2000px" }}
      >
        
        {/* FONDO: SERVICIO TÉCNICO */}
        <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 opacity-5 flex flex-col justify-between py-10">
          <h1 className="font-display font-bold text-[12vw] text-center" 
              style={{ color: isDestroyed ? "#EF4444" : "inherit", transition: "color 0.3s ease" }}>SERVICIO</h1>
          <h1 className="font-display font-bold text-[12vw] text-center"
              style={{ color: isDestroyed ? "#EF4444" : "inherit", transition: "color 0.3s ease" }}>TÉCNICO</h1>
        </div>

        {/* CONTENEDOR TELÉFONO */}
        <div className="relative z-10 w-[70vw] md:w-[50vw] max-w-[320px] aspect-[9/18] will-change-transform">
          <PhoneModel isDestroyed={isDestroyed} p={0} />

          {/* ETIQUETAS */}
          <div className="label-container opacity-0 absolute top-[-5%] -left-[20%] md:-left-[100%]">
            <InfoLabel align="left" icon={<ScanFace />} title="PANTALLAS" subtitle="Cambio de displays." tech="OLED/IPS" quality="A+" />
          </div>
          <div className="label-container opacity-0 absolute top-[35%] -left-[25%] md:-left-[110%]">
            <InfoLabel align="left" icon={<Zap />} title="PLACAS" subtitle="Reparación micro." tech="SMD" quality="PRO" />
          </div>
          <div className="label-container opacity-0 absolute bottom-[5%] -left-[20%] md:-left-[100%]">
            <InfoLabel align="left" icon={<FileCode2 />} title="DATOS" subtitle="Memorias/Cuentas" tech="NAND" quality="SECURE" />
          </div>

          <div className="label-container opacity-0 absolute top-[15%] -right-[20%] md:-right-[100%]">
            <InfoLabel align="right" icon={<Battery />} title="BATERÍAS" subtitle="Original/OEM" tech="Li-ion" quality="MAX" />
          </div>
          <div className="label-container opacity-0 absolute top-[55%] -right-[25%] md:-right-[110%]">
            <InfoLabel align="right" icon={<Cpu />} title="REBALLING" subtitle="BGA High Tech." tech="LAB" quality="IC" />
          </div>
          <div className="label-container opacity-0 absolute bottom-[-5%] -right-[20%] md:-right-[100%]">
            <InfoLabel align="right" icon={<Zap />} title="SOFTWARE" subtitle="Soporte avanzado." tech="OS" quality="FIX" />
          </div>
        </div>
      </div>
    </div>
  );
}