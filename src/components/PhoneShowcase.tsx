'use client';
import { useEffect, useRef, useState } from "react";
import { Smartphone, Cpu, Battery, Zap, ScanFace, FileCode2 } from "lucide-react";

export default function PhoneShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [targetProgress, setTargetProgress] = useState(0);
  const [smoothProgress, setSmoothProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const animate = () => {
      setSmoothProgress(prev => prev + (targetProgress - prev) * 0.08);
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frame);
  }, [targetProgress]);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / (rect.height - window.innerHeight), 0), 1);
      setTargetProgress(progress);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={sectionRef} className="relative h-[900vh] bg-zinc-50 dark:bg-[#080808] selection:bg-amber-500/30">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        
        {/* Fondo con luces */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-500/10 blur-[100px] rounded-full mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-amber-500/10 blur-[100px] rounded-full mix-blend-screen" />
        </div>

        {/* CONTENEDOR ESCALABLE (Se ajusta según el dispositivo) */}
        <div className="relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] aspect-[9/19.5] transition-all duration-700 scale-[0.75] sm:scale-90 lg:scale-100" 
             style={{ perspective: "3000px" }}>
          
          <PhoneModel p={smoothProgress} />

          {/* ETIQUETAS RESPONSIVE */}
          <InfoItem p={smoothProgress} t={0.05} side="left"  
            icon={<Smartphone className="w-5 h-5"/>} 
            title="Cambio Display" 
            desc="Cristal con laminación OCA original." 
            tech="Vacuum" />
          
          <InfoItem p={smoothProgress} t={0.20} side="right" 
            icon={<ScanFace className="w-5 h-5"/>}       
            title="FaceID" 
            desc="Calibración de proyector de puntos." 
            tech="V1S Pro" />
          
          <InfoItem p={smoothProgress} t={0.35} side="left"  
            icon={<Cpu className="w-5 h-5"/>}        
            title="Micro-Soldadura" 
            desc="Reballing de CPU y Memoria RAM." 
            tech="Trinocular" />
          
          <InfoItem p={smoothProgress} t={0.50} side="right" 
            icon={<FileCode2 className="w-5 h-5"/>}      
            title="Pistas" 
            desc="Recuperación de Flex Principal." 
            tech="0.02mm" />
          
          <InfoItem p={smoothProgress} t={0.65} side="left"  
            icon={<Battery className="w-5 h-5"/>}    
            title="Batería BMS" 
            desc="Trasplante para salud al 100%." 
            tech="Spot Weld" />
          
          <InfoItem p={smoothProgress} t={0.80} side="right" 
            icon={<Zap className="w-5 h-5"/>}        
            title="Sistema Carga" 
            desc="Limpieza ultrasónica de puerto." 
            tech="50W Ultra" />
        </div>
      </div>
    </div>
  );
}

function PhoneModel({ p }: { p: number }) {
  const rotY = p * 720; 
  const rotX = 15 + Math.sin(p * Math.PI * 2) * 8;
  const thicknessLayers = Array.from({ length: 14 }); 

  return (
    <div 
      className="relative w-full h-full"
      style={{ 
        transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
        transformStyle: "preserve-3d" 
      }}
    >
      {/* CHASIS Y COMPONENTES (TODO EL HARDWARE QUE TENÍAS) */}
      <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
        {thicknessLayers.map((_, i) => (
          <div key={i} className="absolute inset-0 rounded-[3.5rem] bg-zinc-900 border border-zinc-800"
            style={{ transform: `translateZ(-${i * 1.5}px)`, width: '100%', height: '100%', background: i === 0 || i === 13 ? undefined : '#18181b' }}
          />
        ))}
        {/* Bobina */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-[8px] border-zinc-800 bg-zinc-900/50" 
             style={{ transform: `translateZ(-18px) rotateY(180deg)` }}>
           <div className="absolute inset-0 rounded-full border-[6px] border-amber-700/20" />
        </div>
      </div>

      {/* PLACA DE CARGA & TAPTIC */}
      <Layer z={45} p={p} range={[0.7, 0.95]}>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] h-24 flex justify-between items-end px-4 pb-4">
           <div className="w-10 h-16 bg-zinc-800 rounded-md border border-zinc-600 flex items-center justify-center relative shadow-lg">
              <span className="text-[6px] text-zinc-400 font-mono rotate-90">TAPTIC</span>
           </div>
           <div className="w-24 h-14 bg-emerald-900/90 rounded-lg border border-emerald-600/40 relative">
              <div className="absolute inset-0 opacity-40 bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,#34d399_2px,#34d399_3px)]" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-4 bg-zinc-300 rounded-t-sm" />
           </div>
           <div className="w-12 h-14 bg-zinc-800 rounded-r-2xl border border-zinc-600 shadow-lg" />
        </div>
      </Layer>

      {/* BATERÍA + FLEX */}
      <Layer z={85} p={p} range={[0.5, 0.8]}>
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="absolute right-[25%] top-0 h-full w-8 bg-amber-700 opacity-90 border-x border-amber-500 shadow-lg" />
            <div className="w-[75%] h-[45%] bg-[#111] rounded-xl border border-zinc-700 relative shadow-2xl flex flex-col p-4 z-10">
                <div className="flex justify-between text-[9px] font-mono text-zinc-500 mb-2">
                    <span>Li-ion</span><span>3240mAh</span>
                </div>
                <div className="flex-1 bg-zinc-900/50 rounded flex items-center justify-center border border-white/5">
                    <span className="text-zinc-700 font-bold text-xl tracking-tighter uppercase">Batería</span>
                </div>
            </div>
        </div>
      </Layer>

      {/* PLACA MADRE (A16) */}
      <Layer z={135} p={p} range={[0.25, 0.6]}>
        <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[85%] h-[25%]">
            <div className="absolute inset-0 bg-[#051c14] rounded-lg border border-emerald-800/50 shadow-2xl backdrop-blur-md">
                <div className="relative w-full h-full p-2 flex items-center justify-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-zinc-300 to-zinc-500 rounded-sm shadow-md flex items-center justify-center border border-zinc-400">
                        <div className="text-[8px] text-zinc-700 font-bold text-center">A16<br/>BIONIC</div>
                    </div>
                </div>
            </div>
        </div>
      </Layer>

      {/* PANTALLA */}
      <Layer z={195} p={p} range={[0, 0.3]}>
        <div className="absolute inset-0 rounded-[3.2rem] bg-black border-[4px] border-black overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-zinc-800" />
          <div className="relative h-full w-full bg-zinc-950 flex flex-col items-center justify-center z-10 p-6 text-center">
             <ScanFace className="w-10 h-10 text-emerald-500 mb-2 animate-pulse" />
             <div className="text-white font-mono text-[9px] tracking-[0.2em] uppercase">Diagnostic Mode</div>
          </div>
        </div>
      </Layer>
    </div>
  );
}

function Layer({ children, z, p, range }: { children: React.ReactNode, z: number, p: number, range: [number, number] }) {
  const s = Math.min(Math.max((p - range[0]) / (range[1] - range[0]), 0), 1);
  const opacity = s === 0 ? 1 : (s > 0.95 ? 0 : 1);
  return (
    <div className="absolute inset-0 transition-opacity duration-300"
      style={{ transform: `translateZ(${s * z}px)`, opacity, transformStyle: "preserve-3d" }}>
      {children}
    </div>
  );
}

// COMPONENTE INFOITEM REDISEÑADO PARA SER 100% RESPONSIVE
function InfoItem({ p, t, side, icon, title, desc, tech }: any) {
  const active = p >= t && p < t + 0.14;
  
  return (
    <div 
      className={`absolute top-1/2 left-1/2 transition-all duration-500 ease-out z-50 pointer-events-none
        ${active ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}
        /* Ancho dinámico por dispositivo */
        w-[140px] xs:w-[180px] sm:w-[220px] md:w-[260px] lg:w-[280px]
      `}
      style={{
        /* Desplazamiento lateral que se ajusta por CSS variable */
        transform: `translate(-50%, -50%) translateX(var(--offset-x))`
      } as any}
    >
      <style jsx>{`
        div { 
          /* Móvil pequeño (Default) */
          --offset-x: ${side === 'left' ? '-115%' : '115%'}; 
        }
        @media (min-width: 640px) { 
          /* Tablets */
          --offset-x: ${side === 'left' ? '-140%' : '140%'}; 
        }
        @media (min-width: 1024px) { 
          /* Desktop */
          --offset-x: ${side === 'left' ? '-320px' : '320px'}; 
        }
      `}</style>

      {/* Línea conectora adaptativa */}
      <div className={`hidden sm:block absolute top-1/2 
        ${side === 'left' ? '-right-4 lg:-right-10' : '-left-4 lg:-left-10'} 
        w-4 lg:w-10 h-[1px] bg-emerald-500/30`} />

      <div className="bg-white/95 dark:bg-zinc-900/90 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 p-2 sm:p-3 lg:p-4 rounded-xl lg:rounded-2xl flex items-start gap-2 lg:gap-3 shadow-2xl">
        <div className="p-1.5 sm:p-2 bg-emerald-500/10 rounded-lg text-emerald-500 shrink-0">
          {/* El icono se achica en móvil */}
          <div className="scale-75 sm:scale-100">{icon}</div>
        </div>
        <div className="min-w-0">
          <h3 className="text-zinc-900 dark:text-white text-[10px] sm:text-xs lg:text-sm font-bold leading-tight truncate">{title}</h3>
          <p className="text-zinc-500 dark:text-zinc-400 text-[8px] sm:text-[10px] lg:text-[11px] leading-tight mt-1 line-clamp-2">{desc}</p>
          <div className="mt-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
             <span className="text-[7px] sm:text-[8px] font-mono text-zinc-500 uppercase tracking-tighter">{tech}</span>
          </div>
        </div>
      </div>
    </div>
  );
}