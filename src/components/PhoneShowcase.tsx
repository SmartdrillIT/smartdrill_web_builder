'use client';
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Helper para el despiece (Exploded view) con control individual
function ExplodedLayer({ children, z, p, range }: { 
  children: React.ReactNode, 
  z: number, 
  p: number, 
  range: [number, number] 
}) {
  const s = segment(p, range[0], range[1]);
  // Las capas se elevan en Z y se desvanecen según su segmento de scroll
  const zOffset = s * z; 
  return (
    <div 
      className="absolute inset-0 preserve-3d transition-all duration-100"
      style={{ 
        transform: `translateZ(${zOffset}px)`,
        opacity: s > 0 ? 1 : 0,
        pointerEvents: s > 0.5 ? 'auto' : 'none'
      }}
    >
      {children}
    </div>
  );
}

export default function PhoneShowcase() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sectionHeight = el.offsetHeight;
      const viewport = window.innerHeight;
      
      // Calculamos el progreso real basado en cuánto del div ha pasado por el viewport
      const scrolled = -rect.top;
      const totalScrollable = sectionHeight - viewport;
      const p = Math.min(Math.max(scrolled / totalScrollable, 0), 1);
      setProgress(p);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // Inicializar
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    /* Aumentamos a 800vh para que el scroll sea más suave y lento por cada pieza */
    <div ref={sectionRef} className="relative h-[800vh] bg-zinc-950">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        
        {/* Fondo decorativo que reacciona al scroll */}
        <div className="absolute inset-0 opacity-20" 
             style={{ background: `radial-gradient(circle at center, #10b981 ${progress * 100}%, transparent 70%)` }} />

        <div className="relative w-full max-w-5xl" style={{ perspective: "3000px" }}>
          
          <Phone3D p={progress} />
          
          {/* Etiquetas que aparecen en orden cronológico de scroll */}
          <Info text="Cambio de Display OLED" side="left" s={segment(progress, 0.05, 0.15)} yPos={-180} />
          <Info text="Cámaras Pro" side="right" s={segment(progress, 0.15, 0.25)} yPos={-220} />
          <Info text="Limpieza Integral" side="left" s={segment(progress, 0.25, 0.35)} yPos={-50} />
          <Info text="Batería Nueva" side="right" s={segment(progress, 0.4, 0.5)} yPos={100} />
          <Info text="Micrófono y Altavoz" side="left" s={segment(progress, 0.55, 0.65)} yPos={200} />
          <Info text="Pin de Carga" side="right" s={segment(progress, 0.7, 0.8)} yPos={240} />
          <Info text="Botones y Chasis" side="left" s={segment(progress, 0.85, 0.95)} yPos={0} />
        </div>
      </div>
    </div>
  );
}

function Phone3D({ p }: { p: number }) {
  // Rotación: Da 2 vueltas completas durante todo el scroll
  const rotY = p * 720; 
  const rotX = 10 + (Math.sin(p * Math.PI) * 20);
  const scale = 0.9 + (p * 0.1);

  return (
    <div
      className="relative mx-auto h-[550px] w-[280px] preserve-3d"
      style={{
        transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`,
        transition: "transform 0.1s linear",
      }}
    >
      {/* 1. CHASIS TRASERO (Base fija) */}
      <div className="absolute inset-0 rounded-[44px] bg-zinc-900 border-2 border-zinc-800 shadow-2xl" 
           style={{ transform: "translateZ(-20px)" }}>
           {/* Cámaras traseras */}
           <div className="absolute top-8 left-8 w-24 h-24 bg-zinc-800 rounded-3xl border border-white/5" />
      </div>

      {/* 2. PIN DE CARGA Y ALTAVOZ (Abajo) */}
      <ExplodedLayer z={60} p={p} range={[0.6, 0.85]}>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-40 h-10 bg-zinc-700 rounded-t-lg border-t border-emerald-500/50 flex justify-around items-center px-4">
          <div className="w-2 h-2 rounded-full bg-zinc-500" /> {/* Mic */}
          <div className="w-12 h-3 rounded-sm bg-black" /> {/* Pin */}
          <div className="flex gap-1"> {/* Altavoz */}
            {[1,2,3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-zinc-500" />)}
          </div>
        </div>
      </ExplodedLayer>

      {/* 3. BATERÍA */}
      <ExplodedLayer z={100} p={p} range={[0.4, 0.65]}>
        <div className="absolute top-40 left-6 right-6 bottom-32 bg-zinc-800 rounded-xl border border-white/10 flex flex-col items-center justify-center">
            <div className="text-[10px] text-emerald-500 font-mono">LI-ION BATTERY</div>
            <div className="w-full h-2 bg-emerald-500/20 mt-2 overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: '85%' }} />
            </div>
        </div>
      </ExplodedLayer>

      {/* 4. PLACA MADRE Y CÁMARAS */}
      <ExplodedLayer z={160} p={p} range={[0.2, 0.45]}>
        <div className="absolute top-10 left-6 right-6 h-48 bg-emerald-950/40 border border-emerald-500/30 backdrop-blur-md rounded-2xl p-4">
           <div className="w-8 h-8 bg-emerald-500/40 rounded-full mb-2" /> {/* CPU */}
           <div className="grid grid-cols-3 gap-1">
             <div className="h-1 bg-emerald-500/20 w-full" />
             <div className="h-1 bg-emerald-500/20 w-full" />
             <div className="h-1 bg-emerald-500/20 w-full" />
           </div>
        </div>
      </ExplodedLayer>

      {/* 5. DISPLAY (Capa Superior) */}
      <ExplodedLayer z={250} p={p} range={[0.0, 0.25]}>
        <div className="absolute inset-0 rounded-[44px] bg-black border-[4px] border-zinc-800 overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
          <div className="flex h-full flex-col items-center justify-center p-6">
            <div className="w-20 h-1 bg-zinc-800 rounded-full mb-8" />
            <div className="text-emerald-500 text-xs font-bold tracking-[0.2em] mb-2">DISPLAY OLED</div>
            <div className="w-12 h-12 rounded-full border-2 border-emerald-500/20 flex items-center justify-center">
               <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </ExplodedLayer>
    </div>
  );
}

// --- UTILIDADES ---

function Info({ text, side, s, yPos }: { text: string; side: "left" | "right"; s: number; yPos: number }) {
  const x = side === "left" ? -240 : 240;
  return (
    <div
      className="absolute top-1/2 left-1/2 transition-all duration-300 ease-out"
      style={{
        transform: `translate(${side === 'left' ? x + (1-s)*20 : x - (1-s)*20}px, ${yPos}px) translate(-50%, -50%)`,
        opacity: s,
        filter: `blur(${(1 - s) * 4}px)`
      }}
    >
      <div className="whitespace-nowrap rounded-xl border border-white/10 bg-zinc-900/80 backdrop-blur-xl px-5 py-3 text-sm font-bold text-white shadow-2xl">
        <span className="text-emerald-500 mr-2">●</span> {text}
      </div>
    </div>
  );
}

function segment(p: number, start: number, end: number) {
  return Math.min(Math.max((p - start) / (end - start), 0), 1);
}