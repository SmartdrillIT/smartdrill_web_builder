'use client';

import { useEffect, useRef, useState } from "react";
import anime from "animejs/lib/anime.es.js"; 
import { Cpu, Battery, Zap, ScanFace, FileCode2, AlertTriangle, Fingerprint } from "lucide-react";

export default function PhoneShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<any>(null);
  const [smoothProgress, setSmoothProgress] = useState(0);
  const [targetProgress, setTargetProgress] = useState(0);

  // --- 1. COREOGRAFÍA ANIME.JS (VERSIÓN EXTREMA) ---
  useEffect(() => {
    const tl = anime.timeline({
      autoplay: false,
      duration: 1000, 
      easing: 'linear'
    });

    // Movimiento de cámara principal
    tl.add({
      targets: '.phone-pivot',
      rotateY: [-40, 45], 
      rotateX: [55, 10],  
      rotateZ: [-15, 0],  
      scale: [0.9, 1.1],
      duration: 1000,
    }, 0);

    // 1. PANTALLA FRONTAL
    tl.add({ targets: '.layer-screen', translateZ: [20, 350], rotateX: [0, -10], duration: 1000 }, 0);

    // 2. PLACA BASE
    tl.add({ targets: '.layer-board', translateZ: [10, 200], translateX: [0, -90], translateY: [0, -60], rotateZ: [0, -25], rotateY: [0, -15], duration: 1000 }, 0);

    // 3. BATERÍA
    tl.add({ targets: '.layer-battery', translateZ: [5, 150], translateX: [0, 80], rotateZ: [0, 15], duration: 1000 }, 0);

    // 4. MÓDULO INFERIOR
    tl.add({ targets: '.layer-bottom', translateZ: [0, 100], translateY: [0, 120], rotateX: [0, 20], duration: 1000 }, 0);

    // 5. CARCASA TRASERA DE CRISTAL
    tl.add({ targets: '.layer-back', translateZ: [-20, -200], rotateX: [0, 5], duration: 1000 }, 0);

    // Sombras y Luces dinámicas
    tl.add({ targets: '.glass-reflection', opacity: [0.8, 0], duration: 400 }, 0);
    tl.add({ targets: '.core-glow', opacity: [0, 1], scale: [0.5, 1.5], duration: 1000 }, 0);

    // Aparición épica de las etiquetas
    const labelParams = { opacity: [0, 1], scale: [0.5, 1], duration: 200 };
    tl.add({ targets: '.label-1', ...labelParams, translateX: [50, 0] }, 100);
    tl.add({ targets: '.label-2', ...labelParams, translateX: [-50, 0] }, 250);
    tl.add({ targets: '.label-3', ...labelParams, translateX: [50, 0] }, 400);
    tl.add({ targets: '.label-4', ...labelParams, translateX: [-50, 0] }, 550);
    tl.add({ targets: '.label-5', ...labelParams, translateY: [50, 0] }, 700);

    timelineRef.current = tl;
  }, []);

  // --- 2. LOOP DE SCROLL SUAVE ---
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const height = rect.height - window.innerHeight;
      const progress = Math.min(Math.max(-rect.top / height, 0), 1);
      setTargetProgress(progress);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let frame = 0;
    const animateScroll = () => {
      setSmoothProgress(prev => {
        const diff = targetProgress - prev;
        const newProgress = Math.abs(diff) < 0.001 ? targetProgress : prev + diff * 0.06;
        
        if (timelineRef.current) {
          timelineRef.current.seek(timelineRef.current.duration * newProgress);
        }
        return newProgress;
      });
      frame = requestAnimationFrame(animateScroll);
    };
    animateScroll();
    return () => cancelAnimationFrame(frame);
  }, [targetProgress]);

  const isDestroyed = smoothProgress > 0.90;

  return (
    <div ref={sectionRef} className="relative h-[600vh] bg-[#EBEBEB] dark:bg-[#050505] text-[#1a1a1a] dark:text-[#f0f0f0] transition-colors duration-700 overflow-clip font-sans selection:bg-purple-500">
      
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Syncopate:wght@400;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
        .font-display { font-family: 'Syncopate', sans-serif; }
        .font-tech { font-family: 'Space Mono', monospace; }
        .preserve-3d { transform-style: preserve-3d; }
      `}</style>

      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden" style={{ perspective: "2500px" }}>
        
        {/* TEXTO DE FONDO: SERVICIO TÉCNICO */}
        <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 overflow-hidden">
            {/* SERVICIO - Arriba a la izquierda */}
            <h1 className="absolute top-[10%] md:top-[15%] left-[2%] font-display font-bold text-[18vw] md:text-[12vw] xl:text-[14vw] leading-none opacity-10 md:opacity-20 tracking-tighter transition-colors duration-500 whitespace-nowrap"
                style={{ transform: `translateY(${-smoothProgress * 150}px)`, color: isDestroyed ? '#EF4444' : 'inherit' }}>
              SERVICIO
            </h1>
            
            {/* TÉCNICO - Abajo a la derecha */}
            <h1 className="absolute bottom-[15%] right-[2%] font-display font-bold text-[18vw] md:text-[12vw] xl:text-[14vw] leading-none opacity-10 md:opacity-20 tracking-tighter transition-colors duration-500 text-right whitespace-nowrap"
                style={{ transform: `translateY(${smoothProgress * 150}px)`, color: isDestroyed ? '#EF4444' : 'inherit' }}>
              TÉCNICO
            </h1>
        </div>

        {/* --- ESCENA 3D CONTENEDOR (Ajustado para móvil a w-[180px]) --- */}
        <div className={`relative z-10 w-[180px] sm:w-[300px] md:w-[360px] aspect-[9/18] transition-all duration-500
             ${isDestroyed ? 'grayscale-[0.3] contrast-150' : ''}`}>
          
          <PhoneModel isDestroyed={isDestroyed} p={smoothProgress} />
          
          {/* ETIQUETAS DE ANIME.JS (Responsive total: Se solapan sutilmente en celular para dar efecto 3D sin salirse de la pantalla) */}
          <InfoLabel className="label-1 opacity-0 absolute top-[-5%] left-[-15%] sm:top-[0%] sm:-left-[70%] scale-[0.6] sm:scale-100 origin-top-left" align="left" icon={<ScanFace/>} title="LIDAR & FACE ID" subtitle="Laser Dot Matrix" tech="V1S" />
          <InfoLabel className="label-2 opacity-0 absolute top-[15%] right-[-15%] sm:top-[20%] sm:-right-[60%] scale-[0.6] sm:scale-100 origin-top-right" align="right" icon={<Cpu/>} title="M-SERIES CHIP" subtitle="NPU Processing" tech="3nm" />
          <InfoLabel className="label-3 opacity-0 absolute top-[42%] left-[-15%] sm:top-[45%] sm:-left-[70%] scale-[0.6] sm:scale-100 origin-left" align="left" icon={<Battery/>} title="POWER CELL" subtitle="Graphene Core" tech="5000mAh" />
          <InfoLabel className="label-4 opacity-0 absolute top-[68%] right-[-15%] sm:top-[65%] sm:-right-[60%] scale-[0.6] sm:scale-100 origin-right" align="right" icon={<FileCode2/>} title="LOGIC BOARD" subtitle="Multilayer PCB" tech="Micro-soldered" />
          <InfoLabel className="label-5 opacity-0 absolute top-[90%] left-0 right-0 mx-auto sm:mx-0 sm:left-auto sm:right-auto sm:top-[85%] sm:-left-[40%] scale-[0.6] sm:scale-100 origin-top sm:origin-bottom-left" align="left" icon={<Zap/>} title="MAG-CHARGE" subtitle="Induction Coil" tech="120W" />
        </div>
      </div>
    </div>
  );
}

// ==========================================
// EL TELÉFONO 3D MEJORADO (CON GROSOR)
// ==========================================
function PhoneModel({ isDestroyed, p }: { isDestroyed: boolean, p: number }) {
  const chassisThickness = 16; 
  const chassisLayers = Array.from({ length: chassisThickness });

  return (
    <div className="phone-pivot w-full h-full relative preserve-3d">
      
      {/* LUZ INTERNA MORADA */}
      <div className="core-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-purple-500/20 blur-[100px] rounded-full pointer-events-none opacity-0 preserve-3d" style={{ transform: 'translateZ(0px)' }} />

      {/* 1. CARCASA TRASERA DE CRISTAL */}
      <div className="layer-back absolute inset-0 w-full h-full preserve-3d rounded-[3rem] bg-gradient-to-br from-zinc-800 to-black border-[0.5px] border-zinc-700 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden">
          <div className="absolute inset-0 bg-white/5 backdrop-blur-2xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border-[8px] border-zinc-700/80 bg-black/40 flex items-center justify-center shadow-inner">
             <div className="w-16 h-16 rounded-full border-4 border-dashed border-purple-500/50 flex items-center justify-center animate-[spin_10s_linear_infinite]">
                <Zap className="text-purple-400 w-6 h-6" />
             </div>
          </div>
      </div>

      {/* 2. CHASIS DE ALUMINIO (GROSOR) */}
      <div className="layer-chassis absolute inset-0 preserve-3d">
         {chassisLayers.map((_, i) => (
           <div key={i} 
                className={`absolute inset-0 rounded-[3rem] border border-zinc-400/30 
                ${i === 0 || i === chassisThickness - 1 ? 'bg-zinc-900/90' : 'bg-transparent shadow-[inset_0_0_10px_rgba(255,255,255,0.1)]'}`}
                style={{ 
                  transform: `translateZ(${-i * 1.5}px)`, 
                  borderColor: i % 2 === 0 ? 'rgba(161, 161, 170, 0.4)' : 'rgba(113, 113, 122, 0.2)' 
                }} 
            />
         ))}
         <div className="absolute left-[-4px] top-[20%] w-[4px] h-12 bg-zinc-400 rounded-l-md" style={{ transform: 'translateZ(-10px)' }} />
         <div className="absolute left-[-4px] top-[30%] w-[4px] h-12 bg-zinc-400 rounded-l-md" style={{ transform: 'translateZ(-10px)' }} />
         <div className="absolute right-[-4px] top-[25%] w-[4px] h-16 bg-zinc-400 rounded-r-md" style={{ transform: 'translateZ(-10px)' }} />
      </div>

      {/* 3. MÓDULO INFERIOR */}
      <div className="layer-bottom absolute inset-0 preserve-3d">
         <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[85%] h-20 flex justify-between items-end gap-2">
             <div className="w-12 h-16 bg-gradient-to-t from-zinc-900 to-zinc-800 rounded-md border border-zinc-600 shadow-xl flex items-center justify-center overflow-hidden relative">
                 <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#444_2px,#444_4px)] opacity-30" />
                 <span className="text-[7px] font-tech text-zinc-400 -rotate-90 z-10 bg-zinc-900 px-1">TAPTIC</span>
             </div>
             <div className="flex-1 h-12 bg-zinc-800/90 rounded-md border border-zinc-600 backdrop-blur-md flex items-center justify-center">
                 <div className="w-1/2 h-2 bg-black rounded-full shadow-inner" />
             </div>
         </div>
      </div>

      {/* 4. BATERÍA */}
      <div className="layer-battery absolute top-[15%] right-[8%] w-[45%] h-[58%] preserve-3d bg-[#111] rounded-lg border-2 border-zinc-700 shadow-2xl p-3 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
          <div className="flex justify-between items-center border-b border-zinc-800 pb-1">
             <span className="text-[8px] text-zinc-400 font-tech">Graphene Cell</span>
             <Battery className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="flex-1 flex items-center justify-center">
             <div className="text-center">
                 <div className="text-white font-display text-sm font-bold tracking-widest opacity-90">PK-PRO</div>
                 <div className="text-[10px] text-emerald-400 font-tech mt-1">100% HEALTH</div>
             </div>
          </div>
          <div className="text-[6px] text-zinc-500 font-mono leading-tight text-justify">
             CAUTION: DO NOT PUNCTURE OR INCINERATE. AUTHORIZED PERSONNEL ONLY.
          </div>
      </div>

      {/* 5. PLACA BASE */}
      <div className="layer-board absolute top-[6%] left-[6%] w-[48%] h-[50%] bg-[#0f1115] border border-blue-900/50 rounded-lg shadow-2xl overflow-hidden flex flex-col items-center pt-8 preserve-3d"
           style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)' }}>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="relative w-16 h-16 bg-gradient-to-br from-zinc-700 to-zinc-900 rounded-md border-2 border-zinc-500 shadow-[0_0_15px_rgba(0,0,0,1)] flex flex-col items-center justify-center z-10">
              <Cpu className="text-zinc-400 w-5 h-5 mb-1 opacity-50" />
              <span className="text-[10px] text-white font-bold font-display tracking-widest">M4</span>
          </div>
          <div className="absolute bottom-4 left-4 flex gap-1">
             <div className="w-2 h-3 bg-amber-600 rounded-sm" />
             <div className="w-2 h-3 bg-amber-600 rounded-sm" />
             <div className="w-2 h-2 bg-zinc-400 rounded-sm" />
          </div>
      </div>

      {/* 6. PANTALLA FRONTAL (Cristal con reflejo dinámico y Glitch Error) */}
      <div className="layer-screen absolute inset-0 preserve-3d rounded-[2.8rem] bg-black border-4 border-zinc-800 shadow-[0_30px_60px_rgba(0,0,0,0.8)] overflow-hidden">
           <div className="glass-reflection absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent pointer-events-none z-30" />
           
           {/* Dynamic Island Falsa */}
           <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-zinc-950 rounded-full border border-zinc-800 flex items-center justify-between px-2 z-20">
              <div className="w-2 h-2 rounded-full bg-blue-900/50" />
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_5px_#10b981]" />
           </div>

           {/* ESTADO CRÍTICO (ERROR) */}
           {isDestroyed ? (
             <div className="absolute inset-0 bg-red-950/90 flex flex-col items-center justify-center z-10">
                 <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,#ef4444_1px,transparent_1px)] bg-[size:10px_10px]" />
                 <AlertTriangle className="text-red-500 w-16 h-16 mb-4 animate-bounce shadow-red-500 drop-shadow-2xl" />
                 <div className="font-display text-red-500 text-2xl tracking-widest font-bold">CRITICAL</div>
                 <div className="text-red-400 font-tech text-xs mt-2 border border-red-500/50 p-1 bg-red-900/30">SYSTEM FAILURE</div>
             </div>
           ) : (
             // ESTADO NORMAL (MORADO)
             <div className="absolute inset-0 bg-zinc-900 flex flex-col items-center justify-center z-10 overflow-hidden">
                 <Fingerprint className="text-purple-500 w-14 h-14 mb-4 opacity-50" />
                 <div className="absolute top-1/2 w-full h-1 bg-purple-500/50 shadow-[0_0_20px_#a855f7] animate-[ping_3s_linear_infinite]" />
                 
                 <div className="font-display text-white text-md tracking-widest z-10">DIAGNOSTIC</div>
                 <div className="font-tech text-zinc-400 text-[10px] mt-2 z-10">Running tests...</div>
             </div>
           )}
      </div>
    </div>
  );
}

// ==========================================
// ETIQUETAS (Diseño Cyberpunk Morado)
// ==========================================
function InfoLabel({ className, align, icon, title, subtitle, tech }: any) {
  const isLeft = align === 'left';
  return (
    <div className={`z-50 flex items-center gap-3 w-max ${className}`}>
         {/* Línea conectora láser morada */}
         <div className={`hidden md:block w-16 h-[2px] bg-gradient-to-r ${isLeft ? 'from-transparent to-purple-500 order-last' : 'from-purple-500 to-transparent order-first'}`} />
         
         <div className="p-3 rounded-xl backdrop-blur-2xl border flex items-center gap-4 
              bg-black/60 dark:bg-[#0a0a0a]/80 border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.15)]
              hover:border-purple-500 transition-colors duration-300">
             
             <div className="p-2.5 bg-purple-900/30 text-purple-400 rounded-lg shadow-inner">
                {icon}
             </div>
             
             <div className="text-left">
                <h4 className="text-[11px] font-display font-bold text-white leading-none mb-1.5">{title}</h4>
                <p className="text-[10px] font-tech text-zinc-400 leading-tight mb-2">{subtitle}</p>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-purple-500/10 border border-purple-500/30 rounded-full">
                   <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                   <span className="text-[8px] font-mono text-purple-300">{tech}</span>
                </div>
             </div>
         </div>
    </div>
  );
}