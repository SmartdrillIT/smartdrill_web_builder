'use client';
import { useEffect, useRef } from "react";
import anime from 'animejs/lib/anime.es.js';
import { Phone, Mail, MessageCircle, MapPin, ArrowUpRight, Clock, ShieldCheck, Navigation } from "lucide-react";

export default function ContactSectionPremium() {
  const containerRef = useRef(null);
  
  const lat = "-0.268841";
  const lng = "-78.527817";
  // Enlace corregido para asegurar que el iframe funcione correctamente
  const mapSrc = `https://maps.google.com/maps?q=${lat},${lng}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const mapLink = `https://maps.google.com/?q=${lat},${lng}`;

  useEffect(() => {
    anime({
      targets: '.fade-up-element',
      translateY: [30, 0],
      opacity: [0, 1],
      delay: anime.stagger(100, {start: 200}),
      easing: 'easeOutCubic',
      duration: 800
    });

    anime({
      targets: '.map-container',
      scale: [0.95, 1],
      opacity: [0, 1],
      duration: 1200,
      easing: 'easeOutQuart',
      delay: 600
    });
  }, []);

  const methods = [
    { 
      title: "WhatsApp", 
      icon: <MessageCircle className="w-6 h-6" />, 
      desc: "Respuesta inmediata para cotizaciones.", 
      color: "text-green-600 dark:text-green-500",
      bgIcon: "bg-green-100 dark:bg-green-900/30",
      actions: [{label: "Soporte A", link: "https://wa.me/593987980898"}, {label: "Soporte B", link: "https://wa.me/593987991506"}] 
    },
    { 
      title: "Llamada", 
      icon: <Phone className="w-6 h-6" />, 
      desc: "Atención directa para urgencias.", 
      color: "text-blue-600 dark:text-blue-500",
      bgIcon: "bg-blue-100 dark:bg-blue-900/30",
      actions: [{label: "Llamar línea 1", link: "tel:+593987980898"}, {label: "Llamar línea 2", link: "tel:+593987991506"}] 
    },
    { 
      title: "Correo Electrónico", 
      icon: <Mail className="w-6 h-6" />, 
      desc: "Para consultas formales o empresas.", 
      color: "text-zinc-900 dark:text-white",
      bgIcon: "bg-zinc-100 dark:bg-zinc-800",
      value: "soporte@tech.com", 
      link: "mailto:soporte@tech.com" 
    },
    { 
      title: "Ubicación", 
      icon: <MapPin className="w-6 h-6" />, 
      desc: "Visítanos en nuestro laboratorio.", 
      color: "text-red-600 dark:text-red-500",
      bgIcon: "bg-red-100 dark:bg-red-900/30",
      value: "Ver en Mapas", 
      link: mapLink 
    }
  ];

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#f5f5f7] dark:bg-[#000000] text-zinc-900 dark:text-zinc-100 transition-colors duration-500 font-sans selection:bg-blue-500/30">
      
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32">
        
        {/* --- HEADER --- */}
        <div className="max-w-3xl mb-16 fade-up-element text-center md:text-left mx-auto md:mx-0">
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.1] mb-6">
            Estamos aquí para <br className="hidden md:block" />
            ayudarte.
          </h1>
          <p className="text-xl text-zinc-500 dark:text-zinc-400 font-medium">
            Comunícate con nuestros expertos y dale una nueva vida a tus dispositivos.
          </p>
        </div>

        {/* --- GRID DE MÉTODOS DE CONTACTO --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {methods.map((m, i) => (
            <div 
              key={i}
              className="fade-up-element group flex flex-col justify-between p-8 bg-white dark:bg-[#161616] border border-zinc-200/60 dark:border-zinc-800/60 rounded-[2rem] transition-all duration-300 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1"
            >
              <div>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-105 ${m.bgIcon} ${m.color}`}>
                  {m.icon}
                </div>
                <h3 className="text-xl font-bold tracking-tight mb-2 text-zinc-900 dark:text-white">{m.title}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-8">{m.desc}</p>
              </div>
              
              <div className="space-y-2 mt-auto">
                {m.actions ? (
                   <div className="flex flex-col gap-2">
                     {m.actions.map((act, j) => (
                       <a 
                         key={j} 
                         href={act.link} 
                         className="flex items-center justify-center py-3 text-sm font-semibold bg-zinc-100 dark:bg-[#222] text-zinc-900 dark:text-white rounded-xl hover:bg-zinc-200 dark:hover:bg-[#333] transition-colors"
                       >
                         {act.label}
                       </a>
                     ))}
                   </div>
                ) : (
                  <a 
                    href={m.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center justify-between p-4 bg-zinc-100 dark:bg-[#222] rounded-xl text-sm font-semibold group/btn hover:bg-zinc-200 dark:hover:bg-[#333] transition-colors text-zinc-900 dark:text-white"
                  >
                    <span className="truncate">{m.value}</span>
                    <ArrowUpRight size={18} className="text-zinc-400 group-hover/btn:text-zinc-900 dark:group-hover/btn:text-white transition-colors" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* --- MAPA Y HORARIOS --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          
          {/* Mapa */}
          <div className="map-container lg:col-span-2 h-[400px] md:h-[500px] rounded-[2.5rem] overflow-hidden border border-zinc-200/60 dark:border-zinc-800/60 relative bg-zinc-100 dark:bg-[#161616]">
            <iframe 
               src={mapSrc} 
               width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
               className="grayscale-[0.3] dark:invert dark:grayscale-[0.8] opacity-80 transition-opacity duration-500 hover:opacity-100"
            />
            
            <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 p-4 md:p-6 bg-white/90 dark:bg-[#1c1c1e]/90 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-zinc-700/50 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-lg">
                <div className="text-center sm:text-left">
                  <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Dirección Principal</p>
                  <p className="font-bold text-lg text-zinc-900 dark:text-white tracking-tight">S15-190 P.V. Maldonado</p>
                </div>
                <a 
                  href={mapLink}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 px-6 py-3 rounded-full text-white font-semibold text-sm hover:bg-blue-700 active:scale-95 transition-all"
                >
                  <Navigation size={16} /> Cómo llegar
                </a>
            </div>
          </div>

          {/* Tarjeta de Horarios estilo Widget iOS */}
          <div className="fade-up-element bg-zinc-900 dark:bg-[#161616] text-white p-8 md:p-10 rounded-[2.5rem] flex flex-col justify-between shadow-xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
             
             <div className="relative z-10">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-white">
                  <Clock size={24} />
                </div>
                <h4 className="text-3xl font-bold tracking-tight mb-8 leading-none">
                  Horario de <br/>Atención.
                </h4>
                
                <div className="space-y-5">
                  {[
                    { label: "Lunes a Viernes", time: "09:00 - 18:00" },
                    { label: "Sábados", time: "10:00 - 14:00" }
                  ].map((h, i) => (
                    <div key={i} className="flex flex-col gap-1 border-b border-white/10 pb-4">
                      <span className="text-sm font-medium text-zinc-400">{h.label}</span>
                      <span className="font-semibold text-xl tracking-tight">{h.time}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-2 opacity-50">
                    <span className="text-sm font-medium">Domingo</span>
                    <span className="font-semibold text-sm bg-white/10 px-3 py-1 rounded-full">Cerrado</span>
                  </div>
                </div>
             </div>
             
          </div>
        </div>
      </section>
    </div>
  );
}