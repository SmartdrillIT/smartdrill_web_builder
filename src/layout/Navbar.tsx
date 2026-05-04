'use client';

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Cpu, Smartphone, Wrench, ArrowRight, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import gsap from "gsap";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  
  const menuRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const mobileBtnRef = useRef<HTMLButtonElement>(null);

  const content = t("navbar");

  const NAV_ITEMS = [
    { name: content.links.services, href: "/servicios", icon: Wrench, desc: content.mobile.support },
    { name: content.links.brands, href: "/marcas", icon: Smartphone, desc: "" },
  ];

  // Detectar scroll para cambiar estilo
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animación mejorada del drawer lateral con GSAP
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      // Animación del overlay
      gsap.to(overlayRef.current, {
        opacity: 1,
        display: "block",
        duration: 0.3,
        ease: "power2.out"
      });
      
      // Animación del panel lateral (entrada desde la derecha con efecto resorte)
      gsap.fromTo(menuRef.current,
        { x: "100%", opacity: 0, rotateY: -15 },
        {
          x: "0%",
          opacity: 1,
          rotateY: 0,
          duration: 0.6,
          ease: "back.out(0.8)",
          display: "flex"
        }
      );
      
      // Animación escalonada de los enlaces con efecto de aparición
      gsap.fromTo(linksRef.current,
        { y: 30, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: "power2.out",
          delay: 0.2
        }
      );
      
      // Efecto de pulsación en el botón de cierre (opcional)
      if (mobileBtnRef.current) {
        gsap.to(mobileBtnRef.current, {
          rotate: 90,
          duration: 0.3,
          ease: "back.out(1)"
        });
      }
    } else {
      document.body.style.overflow = 'unset';
      
      // Salida del panel
      gsap.to(menuRef.current, {
        x: "100%",
        opacity: 0,
        rotateY: -10,
        duration: 0.4,
        ease: "power2.in"
      });
      
      // Desvanecer overlay
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          if (overlayRef.current) overlayRef.current.style.display = "none";
          if (menuRef.current) menuRef.current.style.display = "none";
        }
      });
      
      if (mobileBtnRef.current) {
        gsap.to(mobileBtnRef.current, {
          rotate: 0,
          duration: 0.3,
          ease: "back.out(1)"
        });
      }
    }
  }, [isOpen]);

  // Cerrar drawer al cambiar de ruta
  useEffect(() => setIsOpen(false), [pathname]);

  const toggleLang = () => {
    // Animación sutil al cambiar idioma
    gsap.to(".lang-btn", { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 });
    setLanguage(language === "es" ? "en" : "es");
  };

  // Efecto hover en los enlaces del drawer (GSAP)
  const handleLinkHover = (el: HTMLAnchorElement | null, enter: boolean) => {
    if (!el) return;
    if (enter) {
      gsap.to(el, { x: 5, duration: 0.2, ease: "power2.out" });
    } else {
      gsap.to(el, { x: 0, duration: 0.2, ease: "power2.out" });
    }
  };

  return (
    <header className="fixed top-0 z-[100] w-full transition-all duration-300 flex justify-center pointer-events-none">
      {/* Contenedor principal - Responsive mejorado */}
      <div 
        className={`relative pointer-events-auto w-full md:w-[95%] max-w-7xl transition-all duration-500 md:rounded-full ${
          scrolled
            ? "bg-white/90 md:bg-white/30 dark:bg-[#050505]/90 md:dark:bg-[#050505]/40 backdrop-blur-2xl border-b md:border border-white/60 dark:border-white/10 shadow-lg py-2 md:py-3 px-4 sm:px-6"
            : "bg-transparent md:bg-white/10 md:dark:bg-[#050505]/20 md:backdrop-blur-lg md:border border-transparent md:border-white/30 md:dark:border-white/5 py-3 md:py-4 px-4 sm:px-6"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* LOGO - Responsive */}
          <Link href="/" className="z-[110] flex items-center gap-2 sm:gap-3 group">
            <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center bg-zinc-900 dark:bg-white text-white dark:text-black rounded-xl transition-transform duration-500 group-hover:rotate-12">
              <Cpu size={16} className="sm:w-[18px] sm:h-[18px]" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-sm sm:text-lg font-black tracking-tight text-zinc-900 dark:text-zinc-100 leading-none">
                {content.brand}<span className="text-purple-600">{content.brandHighlight}</span>
              </span>
              <span className="hidden xs:block text-[8px] sm:text-[9px] font-medium text-zinc-500 uppercase mt-0.5 tracking-wider">
                {content.tagline}
              </span>
            </div>
          </Link>

          {/* MENÚ DESKTOP (Sin cambios) */}
          <nav className="hidden md:flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
               const Icon = item.icon;
               const isActive = pathname === item.href;
               return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative flex items-center gap-2 px-4 py-2 text-sm font-semibold transition-all rounded-full ${
                    isActive ? "bg-zinc-900 dark:bg-white text-white dark:text-black shadow-md" : "text-zinc-700 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/10"
                  }`}
                >
                  <Icon size={16} />
                  {item.name}
                </Link>
              );
            })}
            <div className="mx-2 h-6 w-[1px] bg-zinc-400/30" />
            <button onClick={toggleLang} className="lang-btn flex items-center gap-2 px-3 py-2 text-sm font-bold text-zinc-700 dark:text-zinc-300">
              <Globe size={16} />
              {language.toUpperCase()}
            </button>
            <Link href="/contacto" className="ml-2 flex items-center gap-2 bg-purple-600 px-6 py-2.5 text-sm font-bold text-white rounded-full hover:bg-purple-700 transition-all active:scale-95 shadow-lg shadow-purple-500/20">
              <span>{content.links.contact}</span>
              <ArrowRight size={16} />
            </Link>
          </nav>

          {/* BOTONES MÓVIL - Diseño mejorado */}
          <div className="flex items-center gap-2 md:hidden z-[110]">
            <button 
              onClick={toggleLang} 
              className="lang-btn flex items-center justify-center h-9 w-12 text-xs font-black text-zinc-600 dark:text-zinc-400 bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-sm active:scale-95 transition-transform"
            >
              {language.toUpperCase()}
            </button>
            <button 
              ref={mobileBtnRef}
              className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-all active:scale-95 ${
                isOpen 
                  ? "bg-zinc-900 dark:bg-white text-white dark:text-black shadow-lg" 
                  : "bg-purple-600 text-white shadow-md shadow-purple-500/20"
              }`} 
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* --- DRAWER MÓVIL MEJORADO --- */}
        
        {/* Overlay con blur */}
        <div 
          ref={overlayRef}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm hidden opacity-0 z-[90] md:hidden"
        />

        {/* Panel lateral rediseñado */}
        <div 
          ref={menuRef}
          className="fixed top-0 right-0 h-screen w-[85%] max-w-[320px] bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-xl z-[100] shadow-2xl border-l border-white/20 dark:border-zinc-800 hidden flex-col opacity-0 md:hidden"
        >
          <div className="flex flex-col h-full p-6 pt-20">
            <span className="text-[10px] font-black uppercase text-purple-500 tracking-[0.2em] mb-6 animate-pulse">
              MENÚ
            </span>
            
            <div className="flex flex-col gap-3">
              {NAV_ITEMS.map((item, index) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    ref={(el) => { linksRef.current[index] = el; }}
                    onMouseEnter={() => handleLinkHover(linksRef.current[index], true)}
                    onMouseLeave={() => handleLinkHover(linksRef.current[index], false)}
                    className={`flex items-center gap-4 p-3 rounded-2xl transition-all border ${
                      isActive
                        ? "bg-purple-100 dark:bg-purple-900/30 border-purple-300 dark:border-purple-700 text-purple-600 shadow-md" 
                        : "bg-zinc-50/80 dark:bg-zinc-900/50 border-transparent text-zinc-600 dark:text-zinc-400 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                    }`}
                  >
                    <div className={`p-2 rounded-xl transition-all ${isActive ? "bg-purple-600 text-white shadow-md" : "bg-zinc-200 dark:bg-zinc-800"}`}>
                      <Icon size={18} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">{item.name}</span>
                      {item.desc && <span className="text-[10px] opacity-70 font-medium">{item.desc}</span>}
                    </div>
                    {isActive && <ArrowRight size={14} className="ml-auto" />}
                  </Link>
                );
              })}
            </div>

            <div className="mt-auto flex flex-col gap-5 pt-8">
              <Link
                href="/contacto"
                ref={(el) => { linksRef.current[NAV_ITEMS.length] = el; }}
                onMouseEnter={() => handleLinkHover(linksRef.current[NAV_ITEMS.length], true)}
                onMouseLeave={() => handleLinkHover(linksRef.current[NAV_ITEMS.length], false)}
                className="flex items-center justify-between bg-gradient-to-r from-purple-600 to-purple-700 text-white p-4 rounded-2xl shadow-xl active:scale-95 transition-transform"
              >
                <span className="font-bold text-sm uppercase tracking-wider">{content.links.contact}</span>
                <ArrowRight size={18} className="animate-pulse" />
              </Link>
              <p className="text-[9px] text-center text-zinc-400 font-medium uppercase tracking-tighter">
                © 2026 {content.brand} {content.brandHighlight}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}