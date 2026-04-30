'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Cpu, Smartphone, Wrench, ArrowRight, Zap, Globe, Users } from "lucide-react";

const NAV_ITEMS = [
  { name: "Servicios", href: "/servicios", icon: Wrench, desc: "Reparación y Mantenimiento" },
  { name: "Marcas", href: "/marcas", icon: Smartphone, desc: "Dispositivos Soportados" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState("ES"); 
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
  }, [isOpen]);

  useEffect(() => setIsOpen(false), [pathname]);

  const toggleLang = () => setLang(prev => prev === "ES" ? "EN" : "ES");

  return (
    <header className="fixed top-0 z-[100] w-full md:pt-4 transition-all duration-300 flex justify-center pointer-events-none">
      
      {/* CONTENEDOR PRINCIPAL (LIQUID GLASS PILL) */}
      <div 
        className={`pointer-events-auto w-full md:w-[95%] max-w-7xl transition-all duration-500 md:rounded-full ${
          scrolled || isOpen
            ? "bg-white/30 dark:bg-[#050505]/40 backdrop-blur-2xl border-b md:border border-white/60 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.1)] md:shadow-[0_8px_32px_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.6)] dark:md:shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.05)] py-3 px-6"
            : "bg-transparent md:bg-white/10 md:dark:bg-[#050505]/20 md:backdrop-blur-lg md:border border-transparent md:border-white/30 md:dark:border-white/5 py-4 px-6 md:py-3"
        }`}
      >
        <div className="flex items-center justify-between">
          
          {/* LOGO (Glassy) */}
          <Link href="/" className="z-50 flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center bg-white/50 dark:bg-white/10 backdrop-blur-md border border-white/60 dark:border-white/20 text-purple-600 dark:text-purple-400 rounded-xl transition-all duration-300 group-hover:bg-purple-500/80 group-hover:text-white shadow-[0_4px_15px_rgba(0,0,0,0.05)] group-hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] group-hover:scale-105">
              <Cpu size={20} className="transition-transform duration-500 group-hover:rotate-180" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-lg font-black tracking-tight text-zinc-900 dark:text-zinc-100 leading-none drop-shadow-sm">
                Telefonia<span className="text-purple-600 dark:text-purple-400">Popular</span>
              </span>
              <span className="text-[10px] font-medium text-zinc-600 dark:text-zinc-400 tracking-wider leading-none mt-0.5 uppercase">
                Servicio Técnico
              </span>
            </div>
          </Link>

          {/* --- DESKTOP NAV --- */}
          <nav className="hidden md:flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
               const Icon = item.icon;
               const isActive = pathname === item.href;
               return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative flex items-center gap-2 px-4 py-2 text-sm font-semibold tracking-wide transition-all duration-300 rounded-full ${
                    isActive
                    ? "bg-white/60 dark:bg-white/10 backdrop-blur-md border border-white/80 dark:border-white/20 text-zinc-900 dark:text-white shadow-sm" 
                    : "text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-white/40 dark:hover:bg-white/5"
                  }`}
                >
                  <Icon size={16} className={isActive ? "text-purple-600 dark:text-purple-400" : "text-zinc-500 group-hover:text-purple-500 transition-colors"} />
                  {item.name}
                </Link>
              );
            })}

            <div className="mx-2 h-6 w-[1px] bg-zinc-400/30 dark:bg-zinc-600/30" />
            
            <button 
              onClick={toggleLang}
              className="flex items-center gap-2 px-3 py-2 text-sm font-bold text-zinc-700 dark:text-zinc-300 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-white/40 dark:hover:bg-white/5 rounded-full transition-all"
            >
              <Globe size={16} />
              {lang}
            </button>

            {/* <Link
              href="/distribuidores/login"
              className="flex items-center gap-2 px-4 py-2 ml-1 text-sm font-semibold text-zinc-700 dark:text-zinc-300 border border-zinc-400/30 dark:border-zinc-600/30 rounded-full hover:border-purple-500/50 hover:bg-purple-500/10 transition-all"
            >
               <Users size={16} />
               Distribuidores
            </Link> */}

            {/* Botón Contacto (Glossy Gradient) */}
            <Link
              href="/contacto"
              className="ml-2 flex items-center gap-2 bg-gradient-to-tr from-purple-600/80 to-purple-400/80 dark:from-purple-600/60 dark:to-purple-400/60 backdrop-blur-md px-6 py-2.5 text-sm font-bold text-white rounded-full transition-all border border-purple-300/50 dark:border-purple-500/30 shadow-[0_4px_20px_rgba(168,85,247,0.3)] hover:shadow-[0_8px_32px_rgba(168,85,247,0.5),inset_0_1px_0_rgba(255,255,255,0.4)] group hover:-translate-y-0.5 hover:bg-purple-500/90"
            >
              <span className="drop-shadow-sm">Contáctanos</span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1 drop-shadow-sm" />
            </Link>
          </nav>

          {/* BOTONES MÓVIL */}
          <div className="flex items-center gap-3 md:hidden">
              <button 
                  onClick={toggleLang}
                  className="flex items-center justify-center h-10 w-10 text-sm font-bold text-zinc-700 dark:text-zinc-300 hover:text-purple-600 bg-white/40 dark:bg-white/5 backdrop-blur-md rounded-full border border-white/50 dark:border-white/10"
              >
                  {lang}
              </button>
              
              <button
                className="relative z-50 flex h-10 w-10 items-center justify-center bg-white/60 dark:bg-white/10 backdrop-blur-md text-zinc-900 dark:text-white rounded-full border border-white/80 dark:border-white/20 shadow-sm active:scale-95 transition-all"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
          </div>
        </div>
      </div>

      {/* --- MENÚ MÓVIL (Fondo de cristal esmerilado) --- */}
      <div
        className={`fixed inset-0 z-40 bg-zinc-900/20 dark:bg-black/40 backdrop-blur-sm transition-opacity duration-300 md:hidden pointer-events-auto ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`fixed right-0 top-0 z-40 h-screen w-[85%] max-w-sm bg-white/50 dark:bg-[#050505]/60 backdrop-blur-2xl border-l border-white/60 dark:border-white/10 shadow-[-10px_0_40px_rgba(0,0,0,0.1)] rounded-l-[2.5rem] p-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden pointer-events-auto flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full pt-20 relative overflow-hidden">
          <p className="mb-6 pb-2 text-xs text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-widest pl-2">
            Navegación
          </p>
          
          <div className="space-y-3">
            {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-4 p-4 rounded-3xl transition-all border ${
                    pathname === item.href 
                    ? "bg-white/60 dark:bg-white/10 border-white/80 dark:border-white/20 text-zinc-900 dark:text-white shadow-sm" 
                    : "bg-transparent border-transparent text-zinc-700 dark:text-zinc-300 hover:bg-white/40 dark:hover:bg-white/5"
                  }`}
                >
                  <div className={`p-2 rounded-2xl border ${pathname === item.href ? "bg-white/80 dark:bg-white/10 border-white dark:border-white/20 shadow-sm" : "bg-white/40 dark:bg-white/5 border-white/50 dark:border-white/10"}`}>
                    <item.icon size={20} className={pathname === item.href ? "text-purple-600 dark:text-purple-400" : "text-zinc-600 dark:text-zinc-400"} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-bold tracking-tight">{item.name}</span>
                    <span className="text-xs opacity-70">{item.desc}</span>
                  </div>
                </Link>
            ))}

            {/* <Link
                  href="/distribuidores/login"
                  className="flex items-center gap-4 p-4 rounded-3xl bg-purple-500/10 border border-purple-500/20 text-purple-700 dark:text-purple-400 mt-2 backdrop-blur-sm"
                >
                  <div className="p-2 rounded-2xl bg-white/60 dark:bg-purple-500/20 border border-white/50 dark:border-purple-500/20 shadow-sm">
                    <Users size={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-bold tracking-tight">Portal Distribuidores</span>
                    <span className="text-xs opacity-70">Acceso exclusivo</span>
                  </div>
            </Link> */}
          </div>

          <div className="mt-auto pb-6">
            <Link
              href="/contacto"
              className="block w-full bg-gradient-to-tr from-purple-600 to-purple-400 dark:from-purple-700 dark:to-purple-500 backdrop-blur-xl p-5 rounded-[2rem] text-white transition-all active:scale-95 shadow-[0_10px_30px_rgba(168,85,247,0.4)] border border-white/30 dark:border-white/10 relative overflow-hidden group"
            >
               {/* Efecto de brillo de cristal al interactuar */}
               <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
               
               <div className="relative z-10 flex flex-col gap-4">
                 {/* Top Row: Estado y Zap */}
                 <div className="flex justify-between items-center">
                   <div className="flex items-center gap-2 bg-white/20 dark:bg-black/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
                     <span className="relative flex h-2 w-2">
                       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                       <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                     </span>
                     <span className="text-[10px] font-bold uppercase tracking-wider drop-shadow-sm">En línea</span>
                   </div>
                   <div className="bg-white/20 p-2 rounded-full border border-white/20 backdrop-blur-sm">
                     <Zap size={16} className="text-yellow-300 drop-shadow-sm" />
                   </div>
                 </div>

                 {/* Bottom Row: Textos y Flecha de acción */}
                 <div className="flex items-end justify-between mt-1">
                    <div>
                      <div className="font-black text-2xl tracking-tight mb-0.5 drop-shadow-md">Contáctanos</div>
                      <div className="text-xs font-medium text-purple-100 drop-shadow-sm">Soporte técnico inmediato</div>
                    </div>
                    <div className="bg-white text-purple-600 p-2.5 rounded-full shadow-lg group-active:scale-90 transition-transform">
                      <ArrowRight size={18} className="stroke-[2.5]" />
                    </div>
                 </div>
               </div>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}