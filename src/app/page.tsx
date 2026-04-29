"use client"; // Necesario si usas Next.js App Router debido a los hooks y animaciones
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import anime from "animejs";
import PhoneShowcase from "../components/PhoneShowcase";
import ServicesGrid from "../components/ServicesGrid";
import QuickRepair from "../components/QuickRepair";
import { MessageCircle, Activity, ArrowDownRight, Search, FileText, Wrench, ShieldCheck, MapPin } from "lucide-react";

// --- Desarmador con ANIME.JS ---
const AnimatedScrewdriver = () => {
  const screwdriverRef = useRef(null);

  useEffect(() => {
    // Animación física con Anime.js
    anime({
      targets: screwdriverRef.current,
      translateX: ['100vw', '15vw'], // Entra desde la derecha hasta quedar detrás del texto
      translateY: ['-200px', '20px'], // Cae un poco
      rotateZ: [1080, -25], // Rueda locamente (3 vueltas) y se detiene en un ángulo de -25 grados
      rotateX: [720, 0], // Efecto de voltereta 3D en el aire
      scale: [2.5, 1.2], // Viene desde "cerca" de la cámara hacia el fondo
      opacity: [0, 0.6], // Queda sutilmente transparente para no opacar el título
      duration: 3000,
      easing: 'easeOutElastic(1, 0.5)', // Efecto de rebote al frenar
      delay: 400
    });
  }, []);

  return (
    <div 
      ref={screwdriverRef} 
      className="absolute top-1/2 left-0 z-10 pointer-events-none drop-shadow-2xl"
      style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
    >
      {/* SVG de Alta Fidelidad con volumen 3D (Gradientes) */}
      <svg width="300" height="80" viewBox="0 0 400 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="handle-grad" x1="0" y1="35" x2="0" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4c1d95" /> {/* Sombra superior */}
            <stop offset="30%" stopColor="#a855f7" /> {/* Brillo de luz */}
            <stop offset="100%" stopColor="#2e1065" /> {/* Sombra inferior */}
          </linearGradient>
          <linearGradient id="metal-grad" x1="0" y1="46" x2="0" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#71717a" />
            <stop offset="40%" stopColor="#f4f4f5" />
            <stop offset="100%" stopColor="#3f3f46" />
          </linearGradient>
          <linearGradient id="grip-grad" x1="0" y1="35" x2="0" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#18181b" />
            <stop offset="50%" stopColor="#3f3f46" />
            <stop offset="100%" stopColor="#09090b" />
          </linearGradient>
        </defs>

        {/* Eje de metal */}
        <rect x="200" y="46" width="160" height="8" fill="url(#metal-grad)" rx="2" />
        {/* Punta de precisión (Estrella/Pentalobe) */}
        <polygon points="360,46 385,48 395,50 385,52 360,54" fill="#27272a" />
        
        {/* Base metálica del mango */}
        <path d="M190 40 H205 V60 H190 Z" fill="url(#metal-grad)" />

        {/* Mango principal del desarmador */}
        <path d="M40 35 H190 A 5 5 0 0 1 195 40 V 60 A 5 5 0 0 1 190 65 H40 A 15 15 0 0 1 25 50 A 15 15 0 0 1 40 35 Z" fill="url(#handle-grad)" />
        
        {/* Textura de agarre (Grips) */}
        <rect x="60" y="35" width="8" height="30" fill="url(#grip-grad)" opacity="0.8"/>
        <rect x="80" y="35" width="8" height="30" fill="url(#grip-grad)" opacity="0.8"/>
        <rect x="100" y="35" width="8" height="30" fill="url(#grip-grad)" opacity="0.8"/>
        <rect x="120" y="35" width="8" height="30" fill="url(#grip-grad)" opacity="0.8"/>
        <rect x="140" y="35" width="8" height="30" fill="url(#grip-grad)" opacity="0.8"/>
        
        {/* Tapa giratoria trasera */}
        <path d="M15 42 H25 V58 H15 A 8 8 0 0 1 7 50 A 8 8 0 0 1 15 42 Z" fill="url(#metal-grad)" />
      </svg>
    </div>
  );
};

export default function Home() {
  // --- ESTADO PARA EL EFECTO SPOTLIGHT ---
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  return (
    <main className="relative min-h-screen bg-[#dce0e6] dark:bg-[#050505] text-zinc-900 dark:text-zinc-100 selection:bg-purple-500/30 transition-colors duration-500">
      
      {/* --- EFECTO SPOTLIGHT (Sigue al ratón) ---
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(147, 51, 234, 0.07), transparent 80%)`,
        }}
      /> */}

      {/* --- TEXTURA DE RUIDO (Grain/Cyber effect) --- */}
      <div className="pointer-events-none fixed inset-0 z-40 opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      {/* --- BOTÓN FLOTANTE WHATSAPP (Animado) --- */}
      <motion.a 
        href="https://wa.me/+5930987980898" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-6 right-6 z-[90] group"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="absolute inset-0 rounded-full bg-purple-600 animate-ping opacity-20" />
        <div className="relative bg-zinc-900 dark:bg-zinc-800 text-white p-3 pr-5 rounded-full shadow-2xl hover:bg-purple-700 transition-colors border border-zinc-700 dark:border-zinc-600 flex items-center gap-3">
            <div className="bg-purple-500 p-2 rounded-full text-white shadow-lg shadow-purple-500/30">
                <MessageCircle className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
                <span className="font-tech text-[10px] text-zinc-400 uppercase leading-none mb-0.5">Servicio Tecnico</span>
                <span className="font-cyber font-bold text-xs uppercase tracking-wide">Contactanos</span>
            </div>
        </div>
      </motion.a>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-40 pb-16 px-6 border-b border-zinc-300 dark:border-zinc-800 overflow-hidden transition-colors duration-500">
        {/* <div className="absolute inset-0 bg-grid-tech opacity-[0.4] pointer-events-none" /> */}
        
        {/* EL COMPONENTE ANIMADO QUE RUEDA AL FONDO */}
        <AnimatedScrewdriver />

        <div className="relative z-50 max-w-7xl mx-auto flex flex-col md:flex-row items-end justify-between gap-12">
          <div className="max-w-3xl relative">
            <motion.h1 
              className="font-cyber text-5xl md:text-7xl lg:text-8xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter leading-[0.9] transition-colors duration-500 relative z-20"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Servicio <br/>
              <motion.span 
                className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-zinc-900 dark:to-zinc-200"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              >
                Tecnico
              </motion.span>
            </motion.h1>
            
            <motion.div 
              className="mt-10 flex flex-col sm:flex-row gap-6 sm:items-center justify-end w-[100%] relative z-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              >
                <p className="font-tech text-lg text-zinc-700 dark:text-zinc-400 max-w-md leading-relaxed border-l-2 border-purple-500 pl-6 transition-colors duration-500 backdrop-blur-sm bg-white/10 dark:bg-black/10 rounded-r-lg">
                  Reparacion de hardware y software de computadoras, tablets y smartphones.
                </p>
            </motion.div>

            {/* BUSCADOR DE REPARACIÓN RÁPIDA */}
            <motion.div 
              className="justify-end w-[175%]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <QuickRepair />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- TICKER DE MARCAS --- */}
      <motion.div 
        className="w-full py-10 overflow-hidden relative transition-colors duration-500 z-40"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="flex w-[200%] animate-scroll hover:[animation-play-state:paused]">
            {[...Array(2)].map((_, i) => (
                <div key={i} className="flex justify-around w-full items-center px-4 gap-8 md:gap-16">
                    {[
                      { name: 'Apple', src: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
                      { name: 'Samsung', src: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Samsung_wordmark.svg' },
                      { name: 'Xiaomi', src: 'https://1000marcas.net/wp-content/uploads/2019/12/Xiaomi-Logo.png', customClass: 'scale-[1.8]' },
                      { name: 'Huawei', src: '/Marcas/Huawei.jpg' },
                      { name: 'Motorola', src: '/Marcas/Motorola.png' },
                      { name: 'Sony', src: '/Marcas/SONY.png' },
                    ].map((brand, idx) => (
                        <div 
                          key={`${brand.name}-${idx}`} 
                          className="flex items-center justify-center w-28 md:w-40 h-12 md:h-16 opacity-40 hover:opacity-100 hover:scale-110 transition-all duration-300 shrink-0 grayscale hover:grayscale-0 cursor-pointer"
                        >
                            <img 
                              src={brand.src} 
                              alt={brand.name} 
                              className={`max-w-full max-h-full object-contain dark:invert transition-transform duration-500 ${brand.customClass || ''}`} 
                            />
                        </div>
                    ))}
                </div>
            ))}
        </div>
        
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#dce0e6] dark:from-[#050505] to-transparent z-10 pointer-events-none transition-colors duration-500" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#dce0e6] dark:from-[#050505] to-transparent z-10 pointer-events-none transition-colors duration-500" />
      </motion.div>

      {/* --- SHOWCASE 3D --- */}
      <div className="relative z-40">
        <PhoneShowcase />
      </div>

      {/* --- SERVICIOS --- */}
      <div className="relative z-40 bg-[#dce0e6] dark:bg-[#050505] border-t border-zinc-300 dark:border-zinc-800 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 pt-24 pb-12 flex items-center justify-between">
             <motion.h2 
               className="font-cyber text-2xl md:text-4xl font-bold text-zinc-900 dark:text-white uppercase tracking-widest flex items-center gap-4"
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.6 }}
             >
                <div className="bg-zinc-900 dark:bg-zinc-800 p-2 text-white transform -rotate-6"><Activity size={24} /></div>
                Servicios
             </motion.h2>
        </div>
        
        <div className="pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                <ServicesGrid />
            </div>
        </div>
      </div>

      

      {/* --- UBICACIÓN Y CONTACTO --- */}
      <section className="relative z-40 bg-[#dce0e6] dark:bg-[#050505] border-t border-zinc-300 dark:border-zinc-800 transition-colors duration-500 py-24">
        <div className="max-w-7xl mx-auto px-6">
            
            <motion.h2 
               className="font-cyber text-2xl md:text-4xl font-bold text-zinc-900 dark:text-white uppercase tracking-widest flex items-center gap-4 mb-16"
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.6 }}
             >
                <div className="bg-zinc-900 dark:bg-zinc-800 p-2 text-white transform rotate-3">
                  <MapPin size={24} />
                </div>
                Nuestra Ubicación
             </motion.h2>

             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
                
                {/* Info de Contacto */}
                <motion.div 
                  className="flex flex-col justify-center space-y-8 p-8 border border-zinc-300 dark:border-zinc-800 rounded-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm shadow-lg"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div>
                        <h3 className="font-tech text-purple-600 dark:text-purple-400 font-bold uppercase tracking-wider mb-2 text-sm">Base de Operaciones</h3>
                        <p className="text-zinc-800 dark:text-zinc-300 font-sans text-lg">
                            <span className="font-bold text-purple-500 text-xl tracking-tight">S15-190</span><br/>
                            Pedro Vicente Maldonado,<br/>
                            Quito 170601, Ecuador
                        </p>
                    </div>

                    <div>
                        <h3 className="font-tech text-purple-600 dark:text-purple-400 font-bold uppercase tracking-wider mb-2 text-sm">Horario de Atención</h3>
                        <ul className="text-zinc-800 dark:text-zinc-300 font-sans space-y-2">
                            <li className="flex justify-between border-b border-zinc-300 dark:border-zinc-700 pb-1"><span>Lunes - Viernes:</span> <span className="font-tech text-zinc-900 dark:text-white">09:00 - 18:00</span></li>
                            <li className="flex justify-between border-b border-zinc-300 dark:border-zinc-700 pb-1 pt-1"><span>Sábado:</span> <span className="font-tech text-zinc-900 dark:text-white">10:00 - 14:00</span></li>
                            <li className="flex justify-between pt-1 text-zinc-500"><span>Domingo:</span> <span className="font-tech text-red-500/50 italic">Cerrado / Offline</span></li>
                        </ul>
                    </div>

                    <div className="pt-4">
                         <a 
                          href="https://www.google.com/maps/search/?api=1&query=-0.268841,-78.527817" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black px-8 py-3 rounded-xl font-bold hover:scale-105 transition-all shadow-xl shadow-purple-500/10 active:scale-95"
                         >
                           Cómo llegar <ArrowDownRight size={18} />
                         </a>
                    </div>
                </motion.div>

                {/* Mapa con tus coordenadas exactas */}
                <motion.div 
                  className="w-full h-[450px] lg:h-auto rounded-3xl overflow-hidden border border-zinc-300 dark:border-zinc-800 relative shadow-2xl group"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <iframe 
                      src="https://maps.google.com/maps?q=-0.268841,-78.527817&hl=es&z=17&output=embed" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen={true} 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      className="grayscale-[0.2] dark:invert dark:grayscale-[0.8] dark:contrast-[1.2] transition-all duration-700 hover:grayscale-0 dark:hover:grayscale-[0.3]"
                    ></iframe>
                    
                    {/* Overlay decorativo de la interfaz */}
                    <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/10 dark:ring-white/10 rounded-3xl z-20" />
                </motion.div>

             </div>
        </div>
      </section>

    </main>
  );
}