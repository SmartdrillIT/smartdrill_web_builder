'use client';

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Smartphone, Wrench, ArrowRight, Globe, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import gsap from "gsap";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();

  const headerRef = useRef<HTMLElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  
  // Refs y estado para la Isla Dinámica
  const islandRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [islandState, setIslandState] = useState({ isOpen: false, title: "", message: "" });

  const [rotation, setRotation] = useState(0);
  const touchStart = useRef({ x: 0, y: 0 });
  const currentRotation = useRef(0);
  const isDragging = useRef(false);
  const activeIndexRef = useRef<number>(0);

  const [hasInteracted, setHasInteracted] = useState(false);

  const content = t("navbar");
  const servicesName = content?.links?.services || "Servicios";
  const brandsName = content?.links?.brands || "Marcas";
  const contactName = content?.links?.contact || "Contáctanos";

  const DESKTOP_ITEMS = [
    { name: servicesName, href: "/servicios", icon: Wrench },
    { name: brandsName, href: "/marcas", icon: Smartphone },
  ];

  const MOBILE_ITEMS = [
    { name: "INICIO", href: "/" },
    { name: servicesName.toUpperCase(), href: "/servicios" },
    { name: brandsName.toUpperCase(), href: "/marcas" },
    { name: contactName.toUpperCase(), href: "/contacto" },
    { name: language === "es" ? "ENGLISH" : "ESPAÑOL", isAction: true },
  ];

  const ANGLE_STEP = 22; 
  const maxRotation = 2 * ANGLE_STEP; 
  const minRotation = -2 * ANGLE_STEP; 

  useEffect(() => {
    gsap.fromTo(headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, delay: 0.5, ease: "power4.out" }
    );

    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lógica de la Isla Dinámica Responsive y debajo del Navbar
  useEffect(() => {
    const handleNotification = (e: any) => {
      setIslandState({ isOpen: true, title: e.detail.title, message: e.detail.message });

      const isMobile = window.innerWidth < 768;
      // Ancho dinámico: 92% en móvil o 380px en desktop
      const targetWidth = isMobile ? window.innerWidth * 0.92 : 380;
      // Posición: Justo debajo del área del navbar
      const targetTop = isMobile ? 85 : 80;

      // Animación de expansión (Gota de pintura)
      gsap.fromTo(islandRef.current,
        { 
          width: 80, 
          height: 20, 
          opacity: 0, 
          y: -20,
          borderRadius: 40 
        },
        { 
          width: targetWidth, 
          height: "auto", 
          minHeight: 70,
          opacity: 1, 
          y: targetTop,
          duration: 0.8, 
          ease: "elastic.out(1, 0.75)", 
          display: "flex" 
        }
      );
      
      gsap.fromTo(contentRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.4, delay: 0.3, ease: "power2.out" }
      );

      // Desaparecer después de 8 segundos
      setTimeout(() => {
        gsap.to(contentRef.current, { opacity: 0, duration: 0.3 });
        gsap.to(islandRef.current, {
          width: 80, 
          height: 20, 
          opacity: 0, 
          y: -20,
          duration: 0.5, 
          ease: "back.in(1.2)", 
          onComplete: () => {
            setIslandState(prev => ({ ...prev, isOpen: false }));
            gsap.set(islandRef.current, { display: "none" });
          }
        });
      }, 8000); 
    };

    window.addEventListener('whatsappQuoteSent', handleNotification);
    return () => window.removeEventListener('whatsappQuoteSent', handleNotification);
  }, []);

  // ... (Resto de la lógica de rotación móvil igual) ...
  useEffect(() => {
    const currentIndex = MOBILE_ITEMS.findIndex(item => item.href === pathname);
    if (currentIndex !== -1) {
      const targetRotation = (currentIndex - 2) * -ANGLE_STEP;
      setRotation(targetRotation);
      activeIndexRef.current = currentIndex;
      gsap.set(circleRef.current, { rotation: targetRotation });
    }
  }, [pathname, language]);

  const toggleLanguage = () => {
    setLanguage(language === "es" ? "en" : "es");
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!hasInteracted) setHasInteracted(true);
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    currentRotation.current = rotation;
    isDragging.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const deltaX = e.touches[0].clientX - touchStart.current.x;
    if (Math.abs(deltaX) > 5) isDragging.current = true;
    let newRot = currentRotation.current + (deltaX * 0.15);
    setRotation(newRot);
    gsap.set(circleRef.current, { rotation: newRot });
  };

  const handleTouchEnd = () => {
    if (!isDragging.current) return;
    let nearest = Math.round(rotation / ANGLE_STEP) * ANGLE_STEP;
    const newActiveIndex = Math.round((nearest * -1) / ANGLE_STEP) + 2;
    setRotation(nearest);
    gsap.to(circleRef.current, {
      rotation: nearest,
      duration: 0.4,
      ease: "back.out(1.1)",
      onComplete: () => {
        if (activeIndexRef.current !== newActiveIndex) {
          activeIndexRef.current = newActiveIndex;
          const selectedItem = MOBILE_ITEMS[newActiveIndex];
          if (selectedItem?.isAction) toggleLanguage();
          else if (selectedItem?.href) router.push(selectedItem.href);
        }
        isDragging.current = false;
      }
    });
  };

  return (
    <header ref={headerRef} className="fixed top-0 z-[100] w-full flex justify-center pt-3 md:pt-4 px-4 pointer-events-none opacity-0">
      
      {/* ISLA DINÁMICA: Estilo Premium (Negro + Verde) */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 z-[50] pointer-events-none flex justify-center items-start w-full px-4">
        <div 
          ref={islandRef}
          className="bg-black text-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 hidden overflow-hidden justify-center items-center py-4 px-5"
          style={{ borderRadius: '32px' }}
        >
          <div ref={contentRef} className="flex items-center gap-4 w-full opacity-0">
            {/* Icono Verde */}
            <div className="bg-green-500/20 p-2.5 rounded-full shrink-0">
              <CheckCircle2 size={22} className="text-green-500" strokeWidth={2.5} />
            </div>
            
            <div className="flex flex-col min-w-0">
              <span className="text-[14px] md:text-[15px] font-medium text-white tracking-tight">
                {islandState.title}
              </span>
              <span className="text-[12px] md:text-[13px] text-zinc-400 font-normal leading-tight mt-0.5">
                {islandState.message}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP NAVBAR */}
      <div className={`hidden md:flex pointer-events-auto items-center justify-between w-[95%] max-w-6xl transition-all duration-500 rounded-full px-6 py-3 border shadow-2xl relative z-[100] ${
          scrolled ? "bg-black/95 backdrop-blur-2xl border-white/10 scale-[0.98]" : "bg-black border-white/5"
        }`}>
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <img src="/logosmartdrillV2.png" alt="Logo SmartDrill" className="h-8 w-auto transition-transform duration-500 group-hover:scale-105" />
          <span className="text-lg font-bold tracking-tighter text-[#f0f0f0]">
            Smart<span className="text-zinc-500">Drill</span>
          </span>
        </Link>

        <nav className="flex items-center gap-2">
          {DESKTOP_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className={`flex items-center gap-2 px-4 py-2 text-[14px] font-medium rounded-full transition-all ${
                pathname === item.href ? "bg-white text-black shadow-md" : "text-zinc-400 hover:text-white hover:bg-white/5"
              }`}>
              <item.icon size={16} /> {item.name}
            </Link>
          ))}
          <div className="h-5 w-[1px] bg-white/10 mx-4" />
          <button onClick={toggleLanguage} className="lang-btn px-3 py-2 text-[13px] font-bold text-zinc-400 hover:text-white flex items-center gap-2">
            <Globe size={16} />
            {language.toUpperCase()}
          </button>
          <Link href="/contacto" className="ml-4 flex items-center gap-2 bg-[#f0f0f0] px-7 py-2.5 text-[14px] font-bold text-black rounded-full hover:bg-white active:scale-95 transition-all shadow-lg shadow-white/5">
            <span>{contactName}</span><ArrowRight size={16} />
          </Link>
        </nav>
      </div>

      {/* MÓVIL NAVBAR */}
      <div className="md:hidden fixed top-0 left-0 w-full h-[100px] z-[120] pointer-events-none overflow-hidden touch-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black/95 via-black/40 to-transparent z-0" />
        
        <div className={`absolute top-[75px] left-1/2 -translate-x-1/2 flex items-center gap-2 text-[9px] font-bold text-zinc-500/80 uppercase tracking-[0.2em] transition-opacity duration-700 pointer-events-none z-[130] ${
            hasInteracted ? "opacity-0" : "opacity-100 animate-pulse"
          }`}
        >
          <ChevronLeft size={12} className="text-orange-500/80" />
          <span>Desliza</span>
          <ChevronRight size={12} className="text-orange-500/80" />
        </div>

        <div 
          className="absolute inset-0 z-10 pointer-events-auto touch-pan-y cursor-grab active:cursor-grabbing"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div 
            ref={circleRef}
            className="absolute left-1/2 top-[-710px] w-[800px] h-[800px] rounded-full will-change-transform"
            style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
          >
            {MOBILE_ITEMS.map((item, i) => {
              const angle = (i - 2) * ANGLE_STEP;
              const isActive = Math.round((rotation * -1) / ANGLE_STEP) + 2 === i;
              
              return (
                <div
                  key={i}
                  className={`absolute top-1/2 left-1/2 flex items-center justify-center font-display tracking-[0.15em] font-bold text-[11px] transition-all duration-300 pointer-events-auto ${isActive ? 'text-white' : 'text-zinc-500 opacity-30'}`}
                  style={{
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(370px) scale(${isActive ? 1.1 : 0.8})`,
                    padding: "15px",
                  }}
                  onClick={() => {
                    if (item.isAction) toggleLanguage();
                    else if (item.href) router.push(item.href);
                  }}
                >
                  <span className="relative">
                    {item.name}
                    {isActive && pathname === item.href && !item.isAction && (
                      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-orange-500 rounded-full" />
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}