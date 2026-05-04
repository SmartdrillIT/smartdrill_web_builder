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
  const [isDestroyed, setIsDestroyed] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setIsDestroyed(self.progress >= 0.9);
        },
      },
      defaults: { duration: 1, ease: "power2.inOut" },
    });

    // Animación 3D del teléfono
    tl.fromTo(
      ".phone-pivot",
      { rotateY: -40, rotateX: 55, rotateZ: -15, scale: 0.9 },
      { rotateY: 45, rotateX: 10, rotateZ: 0, scale: 1.1 }
    )
      .fromTo(".layer-screen", { translateZ: 20 }, { translateZ: 350, rotateX: -10 }, "<")
      .fromTo(".layer-board", { translateZ: 10 }, { translateZ: 200, translateX: -90, translateY: -60, rotateZ: -25, rotateY: -15 }, "<")
      .fromTo(".layer-battery", { translateZ: 5 }, { translateZ: 150, translateX: 80, rotateZ: 15 }, "<")
      .fromTo(".layer-bottom", { translateZ: 0 }, { translateZ: 100, translateY: 120, rotateX: 20 }, "<")
      .fromTo(".layer-back", { translateZ: -20 }, { translateZ: -200, rotateX: 5 }, "<")
      .fromTo(".glass-reflection", { opacity: 0.8 }, { opacity: 0 }, "<")
      .fromTo(".core-glow", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1.5 }, "<+=0.2")
      
      // --- NUEVO: Animación de desbloqueo (Pantalla bloqueo -> Pantalla inicio) ---
      .to(".lock-screen", { opacity: 0, scale: 1.1, filter: "blur(8px)", duration: 0.5 }, "<+=0.1")
      .fromTo(".home-screen", { opacity: 0, scale: 0.9, filter: "blur(5px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.5 }, "<");
      // ----------------------------------------------------------------------------

    // Animación de etiquetas
    const labels = [".label-1", ".label-2", ".label-3", ".label-4", ".label-5"];
    gsap.fromTo(
      labels,
      { opacity: 0, scale: 0.5, x: (i) => (i % 2 === 0 ? 50 : -50) },
      {
        opacity: 1,
        scale: 1,
        x: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative h-[600vh] bg-[#EBEBEB] dark:bg-[#050505] text-[#1a1a1a] dark:text-[#f0f0f0] transition-colors duration-700 overflow-clip font-sans"
    >
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Syncopate:wght@400;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap");
        .font-display { font-family: "Syncopate", sans-serif; }
        .font-tech { font-family: "Space Mono", monospace; }
        .preserve-3d { transform-style: preserve-3d; }
      `}</style>

      <div className="sticky top-0 h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden" style={{ perspective: "2500px" }}>
        
        {/* Background Text */}
        <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 overflow-hidden">
          <h1 className="absolute top-[10%] md:top-[15%] left-[2%] font-display font-bold text-[18vw] md:text-[12vw] opacity-10 md:opacity-20 whitespace-nowrap"
              style={{ color: isDestroyed ? "#EF4444" : "inherit" }}>
            SERVICIO
          </h1>
          <h1 className="absolute bottom-[15%] right-[2%] font-display font-bold text-[18vw] md:text-[12vw] opacity-10 md:opacity-20 text-right whitespace-nowrap"
              style={{ color: isDestroyed ? "#EF4444" : "inherit" }}>
            TÉCNICO
          </h1>
        </div>

        {/* Phone Container (Responsive Sizing) */}
        <div className={`relative z-10 w-[55vw] min-w-[160px] max-w-[220px] sm:max-w-[300px] md:max-w-[360px] aspect-[9/18] transition-all duration-500 ${
            isDestroyed ? "grayscale-[0.3] contrast-150" : ""
          }`}>
          
          <PhoneModel isDestroyed={isDestroyed} p={0} />

          {/* Labels con posiciones responsive (vw para móvil, fijos para sm+) */}
          <InfoLabel
            className="label-1 opacity-0 absolute -top-[8%] -left-[10vw] sm:top-[0%] sm:-left-[75%] md:-left-[85%] scale-[0.65] sm:scale-90 md:scale-100 origin-top-left"
            align="left"
            icon={<ScanFace />}
            title="LIDAR & FACE ID"
            subtitle="Laser Dot Matrix"
            tech="V1S"
          />
          <InfoLabel
            className="label-2 opacity-0 absolute top-[12%] -right-[10vw] sm:top-[20%] sm:-right-[65%] md:-right-[75%] scale-[0.65] sm:scale-90 md:scale-100 origin-top-right"
            align="right"
            icon={<Cpu />}
            title="M-SERIES CHIP"
            subtitle="NPU Processing"
            tech="3nm"
          />
          <InfoLabel
            className="label-3 opacity-0 absolute top-[40%] -left-[10vw] sm:top-[45%] sm:-left-[75%] md:-left-[85%] scale-[0.65] sm:scale-90 md:scale-100 origin-left"
            align="left"
            icon={<Battery />}
            title="POWER CELL"
            subtitle="Graphene Core"
            tech="5000mAh"
          />
          <InfoLabel
            className="label-4 opacity-0 absolute top-[65%] -right-[10vw] sm:top-[65%] sm:-right-[65%] md:-right-[75%] scale-[0.65] sm:scale-90 md:scale-100 origin-right"
            align="right"
            icon={<FileCode2 />}
            title="LOGIC BOARD"
            subtitle="Multilayer PCB"
            tech="Micro-soldered"
          />
          <InfoLabel
            className="label-5 opacity-0 absolute -bottom-[12%] left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-auto sm:right-auto sm:top-[85%] sm:-left-[45%] md:-left-[55%] scale-[0.65] sm:scale-90 md:scale-100 origin-top sm:origin-bottom-left"
            align="left"
            icon={<Zap />}
            title="MAG-CHARGE"
            subtitle="Induction Coil"
            tech="120W"
          />
        </div>
      </div>
    </div>
  );
}