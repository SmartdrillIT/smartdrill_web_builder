"use client";
import { useEffect, useRef } from "react";
import anime from 'animejs/lib/anime.es.js';
import { Phone, Mail, MessageCircle, MapPin, ArrowDownRight, Clock, Shield, Navigation } from "lucide-react";

export default function Contacto() {
  const containerRef = useRef(null);
  
  // Coordenadas exactas proporcionadas
  const lat = "-0.268841";
  const lng = "-78.527817";
  const mapSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=17&output=embed`;

  useEffect(() => {
    // 1. Animación de entrada para las tarjetas (Stagger effect)
    anime({
      targets: '.contact-card',
      translateY: [100, 0],
      opacity: [0, 1],
      delay: anime.stagger(150, {start: 500}),
      easing: 'easeOutElastic(1, .8)',
    });

    // 2. Animación del título (Efecto de escritura/revelado)
    anime({
      targets: '.reveal-text',
      translateX: [-50, 0],
      opacity: [0, 1],
      duration: 1000,
      easing: 'easeOutExpo',
    });

    // 3. Animación de la cuadrícula de fondo
    anime({
      targets: '.bg-grid-line',
      strokeDashoffset: [anime.setDashoffset, 0],
      easing: 'easeInOutSine',
      duration: 2500,
      delay: function(el, i) { return i * 20 },
      direction: 'alternate',
      loop: true
    });

    // 4. Animación específica para el mapa (Radar effect zoom)
    anime({
      targets: '.map-container',
      scale: [0.9, 1],
      opacity: [0, 1],
      duration: 1500,
      easing: 'easeOutQuart',
      delay: 800
    });
  }, []);

  const methods = [
    { title: "WhatsApp", icon: <MessageCircle />, desc: "Respuesta inmediata", color: "text-green-500", border: "hover:border-green-500/50", actions: [{label: "Soporte A", link: "https://wa.me/593987980898"}, {label: "Soporte B", link: "https://wa.me/593987991506"}] },
    { title: "Teléfono", icon: <Phone />, desc: "Llamadas de urgencia", color: "text-blue-500", border: "hover:border-blue-500/50", actions: [{label: "Llamar 1", link: "tel:+593987980898"}, {label: "Llamar 2", link: "tel:+593987991506"}] },
    { title: "Email", icon: <Mail />, desc: "Consultas formales", color: "text-purple-500", border: "hover:border-purple-500/50", value: "soporte@tech.com", link: "mailto:soporte@tech.com" },
    { title: "Ubicación", icon: <MapPin />, desc: "S15-190, Quito", color: "text-red-500", border: "hover:border-red-500/50", value: "Ver en Maps", link: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}` }
  ];

  return (
    <main ref={containerRef} className="relative min-h-screen bg-[#dce0e6] dark:bg-[#050505] text-zinc-900 dark:text-zinc-100 transition-colors duration-500 overflow-hidden font-sans">
      
      {/* FONDO DE CUADRÍCULA ANIMADA */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <svg width="100%" height="100%" className="dark:stroke-purple-500 stroke-purple-900">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" strokeWidth="0.5" className="bg-grid-line" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32">
        {/* HEADER */}
        <div className="max-w-3xl mb-16">
          <div className="reveal-text inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
            <Shield size={14} className="text-purple-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-purple-600 dark:text-purple-400">Canal de Comunicación Seguro</span>
          </div>
          <h1 className="reveal-text font-cyber text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] dark:text-white">
            Estemos en <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">Contacto</span>
          </h1>
        </div>

        {/* GRID DE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {methods.map((m, i) => (
            <div 
              key={i}
              className={`contact-card group relative p-6 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-xl border border-zinc-300 dark:border-zinc-800 rounded-[2rem] transition-all duration-300 ${m.border} hover:shadow-2xl hover:shadow-purple-500/10`}
            >
              <div className={`w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3 ${m.color}`}>
                {m.icon}
              </div>
              <h3 className="font-cyber text-xl font-bold uppercase mb-1">{m.title}</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-500 font-tech mb-6">{m.desc}</p>
              
              <div className="space-y-2">
                {m.actions ? (
                   <div className="grid grid-cols-2 gap-2">
                     {m.actions.map((act, j) => (
                       <a key={j} href={act.link} className="py-2 text-[10px] font-black uppercase text-center bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black rounded-lg hover:bg-purple-600 dark:hover:bg-purple-500 dark:hover:text-white transition-colors">
                         {act.label}
                       </a>
                     ))}
                   </div>
                ) : (
                  <a href={m.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 bg-zinc-200/50 dark:bg-zinc-800/50 rounded-xl text-sm font-bold group/btn transition-colors hover:bg-zinc-300 dark:hover:bg-zinc-700">
                    <span className="truncate">{m.value}</span>
                    <ArrowDownRight size={16} className="transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* SECCIÓN INFERIOR: MAPA + HORARIOS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* MAPA ACTUALIZADO */}
          <div className="map-container lg:col-span-2 h-[450px] rounded-[2.5rem] overflow-hidden border border-zinc-300 dark:border-zinc-800 relative shadow-inner group">
            <iframe 
               src={mapSrc} 
               width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
               className="grayscale-[0.5] contrast-[1.2] dark:invert dark:grayscale-[0.9] transition-all duration-1000 group-hover:grayscale-0 dark:group-hover:grayscale-[0.3]"
            />
            {/* Overlay de Interfaz de Mapa */}
            <div className="absolute top-6 left-6 pointer-events-none">
              <div className="bg-zinc-900/90 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white">Target Acquired: Quito Base</span>
              </div>
            </div>

            <div className="absolute bottom-6 left-6 right-6 p-5 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-white/20 flex flex-wrap justify-between items-center gap-4 shadow-2xl">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-purple-600">Dirección Confirmada</p>
                  <p className="font-tech font-bold text-lg leading-tight uppercase">S15-190 P.V. Maldonado</p>
                </div>
                <a 
                  href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-zinc-900 dark:bg-purple-600 px-6 py-3 rounded-xl text-white font-black text-xs uppercase tracking-tighter hover:scale-105 active:scale-95 transition-all shadow-xl shadow-purple-500/20"
                >
                  <Navigation size={16} /> Cómo llegar
                </a>
            </div>
          </div>

          {/* HORARIOS */}
          <div className="contact-card bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 p-8 rounded-[2.5rem] flex flex-col justify-between shadow-2xl overflow-hidden relative group">
             <Clock className="absolute -right-12 -top-12 w-64 h-64 opacity-5 group-hover:rotate-45 transition-transform duration-1000" />
             <div className="relative z-10">
                <h4 className="font-cyber text-2xl font-black uppercase mb-8 leading-none">Status del <br/>Laboratorio</h4>
                <div className="space-y-4">
                  {[
                    { label: "Lun - Vie", time: "09:00 - 18:00" },
                    { label: "Sábado", time: "10:00 - 14:00" }
                  ].map((h, i) => (
                    <div key={i} className="flex justify-between items-end border-b border-white/10 dark:border-zinc-900/10 pb-2">
                      <span className="font-tech text-xs opacity-60 uppercase">{h.label}</span>
                      <span className="font-tech font-bold text-xl">{h.time}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-end opacity-40">
                    <span className="font-tech text-xs uppercase">Domingo</span>
                    <span className="font-tech font-bold text-xl italic">Offline</span>
                  </div>
                </div>
             </div>
             <div className="relative z-10 pt-6">
                <div className="flex items-center gap-3 text-xs font-tech text-purple-400">
                  <div className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
                  SISTEMA EN LÍNEA
                </div>
             </div>
          </div>
        </div>
      </section>
    </main>
  );
}