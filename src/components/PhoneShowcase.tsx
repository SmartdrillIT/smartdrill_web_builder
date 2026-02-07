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
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden perspective-container">
        
        {/* Luces ambientales de taller técnico */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-500/10 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-500/10 dark:bg-amber-500/5 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen" />
        </div>

        <div className="relative w-full max-w-[320px] md:max-w-[360px] aspect-[9/19.5]" style={{ perspective: "3000px" }}>
          <PhoneModel p={smoothProgress} />

          {/* ETIQUETAS DE SERVICIO TÉCNICO AVANZADO */}
          
          {/* Pantalla */}
          <InfoItem p={smoothProgress} t={0.05} side="left"  
            icon={<Smartphone className="w-5 h-5"/>} 
            title="Cambio de Display" 
            desc="Cambio de cristal con laminación OCA. Conservación de panel original." 
            tech="Vacuum Laminator" />
          
          {/* Sensores / FaceID */}
          <InfoItem p={smoothProgress} t={0.20} side="right" 
            icon={<ScanFace className="w-5 h-5"/>}       
            title="Calibración de Sensores" 
            desc="Alineación de proyector de puntos y cámara infrarroja." 
            tech="FaceID Programmer" />
          
          {/* Placa Madre */}
          <InfoItem p={smoothProgress} t={0.35} side="left"  
            icon={<Cpu className="w-5 h-5"/>}        
            title="Micro-Soldadura (Reballing)" 
            desc="Resoldado de CPU y Memoria. Reparación de líneas cortadas." 
            tech="Microscopio Trinocular" />
          
          {/* Flex Interconexión */}
          <InfoItem p={smoothProgress} t={0.50} side="right" 
            icon={<FileCode2 className="w-5 h-5"/>}      
            title="Reconstrucción de Pistas" 
            desc="Recuperación de Flex Principal. Jumper en líneas de datos." 
            tech="Hilo 0.02mm" />
          
          {/* Batería */}
          <InfoItem p={smoothProgress} t={0.65} side="left"  
            icon={<Battery className="w-5 h-5"/>}    
            title="Trasplante de BMS" 
            desc="Soldadura de flex original a nueva celda para salud 100%." 
            tech="Soldadora de Punto" />
          
          {/* Carga */}
          <InfoItem p={smoothProgress} t={0.80} side="right" 
            icon={<Zap className="w-5 h-5"/>}        
            title="Sistema de Carga" 
            desc="Limpieza ultrasónica de puerto y refuerzo de anclajes." 
            tech="Ultrasonido 50W" />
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
      {/* 1. CHASIS UNIBODY (SÓLIDO) */}
      <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
        {thicknessLayers.map((_, i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-[3.5rem] bg-zinc-900 border border-zinc-800"
            style={{
              transform: `translateZ(-${i * 1.5}px)`, 
              width: '100%', height: '100%',
              // Simula el acabado mate del aluminio
              background: i === 0 || i === 13 ? undefined : '#18181b'
            }}
          />
        ))}
        {/* Borde exterior metálico */}
        <div className="absolute inset-0 rounded-[3.5rem] border-[4px] border-zinc-600/50" style={{ transform: 'translateZ(-1px)' }}/>
        
        {/* Bobina de carga inalámbrica (Pegada al chasis trasero) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-[8px] border-zinc-800 bg-zinc-900/50" 
             style={{ transform: `translateZ(-18px) rotateY(180deg)` }}>
           <div className="absolute inset-0 rounded-full border-[6px] border-amber-700/20" />
           <div className="absolute inset-2 rounded-full border-[4px] border-amber-700/30" />
        </div>
      </div>

      {/* 2. PLACA DE CARGA & TAPTIC ENGINE (Abajo) */}
      <Layer z={40} p={p} range={[0.7, 0.95]}>
        {/* Placa Sub (Puerto de Carga) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] h-24 flex justify-between items-end px-4 pb-4">
           
           {/* Taptic Engine (Motor Vibración) */}
           <div className="w-10 h-16 bg-zinc-800 rounded-md border border-zinc-600 flex items-center justify-center relative shadow-lg">
              <span className="text-[6px] text-zinc-400 font-mono rotate-90 tracking-widest">TAPTIC</span>
              {/* Conector Flex */}
              <div className="absolute -top-4 right-2 w-4 h-8 bg-amber-600/80 border border-amber-500 rounded-sm" />
           </div>

           {/* Puerto de Carga Central PCB */}
           <div className="w-24 h-14 bg-emerald-900/90 rounded-lg border border-emerald-600/40 relative shadow-xl backdrop-blur-sm overflow-hidden">
              {/* Patrón de circuitos */}
              <div className="absolute inset-0 opacity-40 bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,#34d399_2px,#34d399_3px)]" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-6 bg-zinc-300 rounded-t-md border-x border-t border-zinc-400 shadow-inner" /> {/* USB-C */}
              
              {/* Puntos de prueba dorados */}
              <div className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-yellow-500 shadow-sm" />
              <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-yellow-500 shadow-sm" />
           </div>

           {/* Altavoz */}
           <div className="w-12 h-14 bg-zinc-800 rounded-r-2xl rounded-l-md border border-zinc-600 shadow-lg relative">
              <div className="absolute right-2 bottom-2 flex gap-1">
                 <div className="w-1 h-1 bg-black rounded-full"/>
                 <div className="w-1 h-1 bg-black rounded-full"/>
              </div>
           </div>
        </div>
      </Layer>

      {/* 3. BATERÍA + FLEX DE INTERCONEXIÓN */}
      <Layer z={80} p={p} range={[0.5, 0.8]}>
        <div className="absolute inset-0 flex items-center justify-center">
            {/* CABLES FLEX PRINCIPALES (Pasan por encima de la batería) */}
            <div className="absolute h-[60%] w-full pointer-events-none z-20">
                {/* Flex Principal (Main) */}
                <div className="absolute right-[25%] top-0 h-full w-8 bg-gradient-to-b from-amber-600 via-amber-700 to-amber-600 opacity-90 border-x border-amber-500 shadow-lg flex flex-col items-center justify-between">
                    {/* Conector arriba */}
                    <div className="w-full h-4 bg-zinc-300 border border-zinc-400 rounded-sm mb-1" />
                    {/* Líneas internas */}
                    <div className="h-full w-[20%] border-x border-amber-900/20" />
                    {/* Conector abajo */}
                    <div className="w-full h-4 bg-zinc-300 border border-zinc-400 rounded-sm mt-1" />
                </div>
                {/* Flex de Pantalla (va hacia un lado) */}
                <div className="absolute left-[20%] bottom-[10%] w-8 h-[40%] bg-zinc-900 border-x border-zinc-700 opacity-80 rotate-3 rounded-lg" />
            </div>

            {/* Batería */}
            <div className="w-[75%] h-[45%] bg-[#111] rounded-xl border border-zinc-700 relative shadow-2xl flex flex-col p-4 z-10">
                <div className="flex justify-between text-[9px] font-mono text-zinc-500 mb-2">
                    <span>Li-ion Polymer</span>
                    <span>3240mAh</span>
                </div>
                <div className="flex-1 bg-zinc-900/50 rounded flex items-center justify-center border border-white/5">
                    <span className="text-zinc-700 font-bold text-2xl tracking-tighter">BATERIA</span>
                </div>
                {/* Etiqueta de advertencia */}
                <div className="mt-2 h-10 w-full bg-yellow-600/10 border border-yellow-600/30 rounded flex items-center p-2 gap-2">
                    <div className="w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center text-black font-bold text-[8px]">!</div>
                    <div className="h-1 w-full bg-zinc-800 rounded overflow-hidden">
                       <div className="h-full w-[98%] bg-green-500" />
                    </div>
                </div>
                {/* Flex de Batería (Doblado) */}
                <div className="absolute -top-4 left-8 w-8 h-8 bg-black border border-zinc-600 rounded-t-md" style={{ transform: 'rotateX(45deg)'}}>
                     <div className="w-full h-2 bg-amber-600 mt-2" />
                </div>
            </div>
        </div>
      </Layer>

      {/* 4. PLACA MADRE (Logic Board) */}
      <Layer z={130} p={p} range={[0.25, 0.6]}>
        <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[85%] h-[25%]">
            {/* PCB Base */}
            <div className="absolute inset-0 bg-[#051c14] rounded-lg border border-emerald-800/50 shadow-2xl overflow-hidden backdrop-blur-md">
                {/* Chips y Componentes */}
                <div className="relative w-full h-full p-2">
                    {/* A16 Bionic (Blindaje Metálico Central) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-zinc-300 to-zinc-500 rounded-sm shadow-md flex items-center justify-center border border-zinc-400">
                        <div className="text-[8px] text-zinc-700 font-bold text-center leading-none">
                            A16<br/><span className="text-[6px]">BIONIC</span>
                        </div>
                    </div>

                    {/* Módulo de Cámaras (Lado derecho de la placa) */}
                    <div className="absolute top-2 right-2 w-12 h-20 bg-zinc-800 rounded border border-zinc-600 p-1 flex flex-col gap-1 shadow-inner">
                        <div className="w-full aspect-square rounded-full bg-[#0a0a0a] border border-blue-900/30 relative overflow-hidden">
                             <div className="absolute inset-2 rounded-full bg-blue-900/20" /> {/* Lente */}
                        </div>
                        <div className="w-full aspect-square rounded-full bg-[#0a0a0a] border border-blue-900/30" />
                    </div>

                    {/* Conectores FPC (Pequeños rectángulos donde conectan los flex) */}
                    <div className="absolute bottom-1 left-4 flex gap-1">
                        {[1,2,3,4].map(i => (
                            <div key={i} className="w-6 h-1.5 bg-zinc-300 border border-zinc-400 rounded-[1px]" />
                        ))}
                    </div>

                    {/* Componentes pasivos (Condensadores) */}
                    <div className="absolute top-4 left-4 flex flex-wrap w-8 gap-0.5">
                        {Array.from({length: 12}).map((_,i) => (
                            <div key={i} className="w-1.5 h-1 bg-amber-700/80 rounded-[0.5px]" />
                        ))}
                    </div>
                </div>
            </div>

            {/* Módulo FaceID (Arriba Centro) */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-20 h-6 bg-black border border-zinc-700 rounded-b-lg flex justify-center items-center gap-3 z-20">
                 <div className="w-2 h-2 rounded-full bg-purple-900/50 border border-purple-500/30" /> {/* IR */}
                 <div className="w-2 h-2 rounded-full bg-blue-900/50 border border-blue-500/30" /> {/* Dot Projector */}
            </div>
        </div>
      </Layer>

      {/* 5. PANTALLA (Display Assembly) */}
      <Layer z={190} p={p} range={[0, 0.3]}>
        <div className="absolute inset-0 rounded-[3.2rem] bg-black border-[4px] border-black overflow-hidden shadow-2xl">
          {/* Parte trasera del display (Metal Plate) */}
          <div className="absolute inset-0 bg-zinc-800" />
          
          <div className="relative h-full w-full bg-zinc-950 flex flex-col items-center justify-center z-10">
             {/* Reflejo de cristal roto reparado? No, mejor impoluto */}
             <div className="absolute -top-[100%] -left-[100%] w-[300%] h-[300%] bg-gradient-to-br from-transparent via-white/10 to-transparent rotate-45 pointer-events-none animate-pulse" />
             
             <div className="text-center space-y-2">
                <ScanFace className="w-12 h-12 text-emerald-500 mx-auto animate-pulse" />
                <div className="text-white font-mono text-xs tracking-widest">MODE DIAGNOSTIC</div>
                <div className="text-emerald-500 text-4xl font-bold tracking-tighter"></div>
             </div>
             
             {/* Cables colgando de la pantalla hacia adentro */}
             <div className="absolute top-[15%] right-0 w-12 h-32 bg-amber-600/20 blur-sm rotate-12 -z-10" />
          </div>
        </div>
      </Layer>
    </div>
  );
}

interface LayerProps {
  children: React.ReactNode;
  z: number;
  p: number;
  range: [number, number];
}

function Layer({ children, z, p, range }: LayerProps) {
  const s = Math.min(Math.max((p - range[0]) / (range[1] - range[0]), 0), 1);
  const opacity = s === 0 ? 1 : (s > 0.95 ? 0 : 1);
  return (
    <div 
      className="absolute inset-0 transition-opacity duration-300 ease-linear"
      style={{ 
        transform: `translateZ(${s * z}px)`,
        opacity: opacity,
        transformStyle: "preserve-3d"
      }}
    >
      {children}
    </div>
  );
}

interface InfoItemProps {
  p: number;
  t: number;
  side: "left" | "right";
  icon: React.ReactNode;
  title: string;
  desc: string;
  tech: string;
}

function InfoItem({ p, t, side, icon, title, desc, tech }: InfoItemProps) {
  const active = p >= t && p < t + 0.14;
  
  return (
    <div 
      className={`absolute top-1/2 left-1/2 w-72 transition-all duration-500 ease-out z-50 pointer-events-none
        ${active ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-90'}
      `}
      style={{
        transform: `translate(-50%, -50%) translate(${side === 'left' ? -300 : 300}px, 0)`
      }}
    >
      {/* Línea conectora */}
      <div className={`absolute top-1/2 ${side === 'left' ? '-right-24' : '-left-24'} w-24 h-[2px] bg-gradient-to-r ${side === 'left' ? 'from-emerald-500 to-transparent' : 'from-transparent to-emerald-500'} opacity-50`} />
      <div className={`absolute top-1/2 ${side === 'left' ? '-right-2' : '-left-2'} w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]`} />

      <div className={`bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl flex items-start gap-4 shadow-2xl transition-all duration-300
        ${active ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}
      `}>
        <div className="p-2.5 bg-emerald-100 dark:bg-emerald-500/10 rounded-lg text-emerald-600 dark:text-emerald-500 shadow-inner">
          {icon}
        </div>
        <div>
          <h3 className="text-zinc-900 dark:text-white text-sm font-bold leading-none mb-1">{title}</h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-[11px] leading-relaxed mb-2">{desc}</p>
          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
             <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
             <span className="text-[9px] font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">{tech}</span>
          </div>
        </div>
      </div>
    </div>
  );
}