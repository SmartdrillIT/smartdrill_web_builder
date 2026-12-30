'use client';

import { useMemo, useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Globe, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import DynamicIsland from "./DynamicIsland";
import gsap from "gsap";

export default function Navbar() {
  const [scrollCollapsed, setScrollCollapsed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();

  const headerRef = useRef<HTMLElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  const [rotation, setRotation] = useState(0);
  const touchStart = useRef({ x: 0, y: 0 });
  const currentRotation = useRef(0);
  const isDragging = useRef(false);
  const activeIndexRef = useRef<number>(0);

  const [hasInteracted, setHasInteracted] = useState(false);

  const expanded = !scrollCollapsed || hovered;

  const content = t("navbar");
  const navMobile = t("navMobile");
  const servicesName = content?.links?.services || "Servicios";
  const brandsName = content?.links?.brands || "Marcas";
  const contactName = content?.links?.contact || "Contáctanos";
  const mobileHomeName = navMobile?.home || "INICIO";
  const swipeHint = navMobile?.swipe || "Desliza";

  const DESKTOP_ITEMS: { name: string; href: string }[] = [
    { name: servicesName, href: "/servicios" },
    { name: brandsName, href: "/marcas" },
  ];

  const MOBILE_ITEMS = useMemo(
    () => [
      { name: mobileHomeName, href: "/" },
      { name: servicesName.toUpperCase(), href: "/servicios" },
      { name: brandsName.toUpperCase(), href: "/marcas" },
      { name: contactName.toUpperCase(), href: "/contacto" },
      { name: language === "es" ? "ENGLISH" : "ESPAÑOL", isAction: true },
    ],
    [mobileHomeName, servicesName, brandsName, contactName, language]
  );

  const ANGLE_STEP = 22;

  useEffect(() => {
    gsap.fromTo(headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, delay: 0.5, ease: "power4.out" }
    );

    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 6) {
        if (y <= 40) setScrollCollapsed(false);
        else setScrollCollapsed(y > lastY);
        lastY = y;
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ... (Resto de la lógica de rotación móvil igual) ...
  useEffect(() => {
    const currentIndex = MOBILE_ITEMS.findIndex(item => item.href === pathname);
    if (currentIndex !== -1) {
      const targetRotation = (currentIndex - 2) * -ANGLE_STEP;
      // Sincroniza el carrusel con la ruta (gsap es sistema externo).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRotation(targetRotation);
      activeIndexRef.current = currentIndex;
      gsap.set(circleRef.current, { rotation: targetRotation });
    }
  }, [pathname, MOBILE_ITEMS]);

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
    const newRot = currentRotation.current + (deltaX * 0.15);
    setRotation(newRot);
    gsap.set(circleRef.current, { rotation: newRot });
  };

  const activateMobileItem = (index: number) => {
    const clamped = Math.max(0, Math.min(MOBILE_ITEMS.length - 1, index));
    const targetRotation = (clamped - 2) * -ANGLE_STEP;
    setHasInteracted(true);
    setRotation(targetRotation);
    activeIndexRef.current = clamped;
    gsap.to(circleRef.current, {
      rotation: targetRotation,
      duration: 0.4,
      ease: "back.out(1.1)",
    });
    const selectedItem = MOBILE_ITEMS[clamped];
    if (selectedItem?.isAction) toggleLanguage();
    else if (selectedItem?.href) router.push(selectedItem.href);
  };

  const handleTouchEnd = () => {
    if (!isDragging.current) return;
    const nearest = Math.round(rotation / ANGLE_STEP) * ANGLE_STEP;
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

  const handleCarouselKeyDown = (e: React.KeyboardEvent) => {
    const current = Math.round((rotation * -1) / ANGLE_STEP) + 2;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      activateMobileItem(current - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      activateMobileItem(current + 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      activateMobileItem(0);
    } else if (e.key === "End") {
      e.preventDefault();
      activateMobileItem(MOBILE_ITEMS.length - 1);
    }
  };

  const handleItemKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activateMobileItem(index);
    }
  };

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-[20px] pointer-events-none opacity-0">

      {/* ISLA DINÁMICA: avisos de cotización */}
      <DynamicIsland />

      {/* DESKTOP NAVBAR: píldora Dynamic Island */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="pointer-events-auto relative z-[100] hidden h-[64px] items-center overflow-hidden rounded-full bg-[#0A0A0A] p-[10px] shadow-[0_18px_50px_-10px_rgba(0,0,0,0.55)] ring-1 ring-white/10 md:flex"
      >
        <Link
          href="/"
          aria-label={language === "es" ? "SmartDrill — Inicio" : "SmartDrill — Home"}
          className="flex shrink-0 items-center gap-2.5 pl-2.5 pr-2"
        >
          <span className="relative block h-7 w-7 shrink-0">
            <Image
              src="/logo-smartdrill.webp"
              alt=""
              fill
              sizes="28px"
              priority
              className="object-contain brightness-0 invert"
            />
          </span>
          <span className="whitespace-nowrap text-[19px] font-extrabold leading-none tracking-tight text-white">
            Smart<span className="text-zinc-400">Drill</span>
          </span>
        </Link>

        {/* Contenido expandible */}
        <div
          inert={!expanded}
          aria-hidden={!expanded}
          className={`grid transition-[grid-template-columns,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            expanded ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0"
          }`}
        >
          <div className="min-w-0 overflow-hidden">
            <div className="flex w-max items-center gap-1 whitespace-nowrap pl-3 pr-1">
              <nav
                className="flex items-center gap-0.5"
                aria-label={language === "es" ? "Navegación principal" : "Main navigation"}
              >
                {DESKTOP_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex shrink-0 items-center rounded-full px-3 py-2 text-[14px] font-medium leading-none transition-colors ${
                      pathname === item.href
                        ? "text-white"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              <span className="mx-2 h-4 w-px shrink-0 bg-white/15" aria-hidden="true" />

              <button
                type="button"
                onClick={toggleLanguage}
                aria-label={language === "es" ? "ES — Cambiar a inglés" : "EN — Switch to Spanish"}
                className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-bold leading-none tracking-wide text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Globe size={13} />
                {language.toUpperCase()}
              </button>

              <Link
                href="/contacto"
                className="ml-1 flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-[#6366F1] px-5 text-[14px] font-semibold leading-none text-white transition-[background-color,transform] duration-300 hover:bg-[#7478F5] active:scale-[0.97]"
              >
                {contactName}
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Indicador de 3 puntos (estado colapsado) */}
        <div
          aria-hidden="true"
          className={`flex shrink-0 items-center overflow-hidden transition-[width,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            expanded ? "w-0 opacity-0" : "w-[54px] opacity-100"
          }`}
        >
          <span className="flex w-full items-center justify-center gap-[5px] pl-2 pr-3">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-[5px] w-[5px] shrink-0 rounded-full bg-white"
                animate={
                  expanded
                    ? { scale: 1, opacity: 1 }
                    : { scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }
                }
                transition={
                  expanded
                    ? { duration: 0.2 }
                    : {
                        duration: 1.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.16,
                      }
                }
              />
            ))}
          </span>
        </div>
      </div>

      {/* MÓVIL NAVBAR */}
      <div
        className="md:hidden fixed top-0 left-0 w-full max-w-full h-[6.25rem] z-[120] pointer-events-none overflow-hidden touch-none"
        role="navigation"
        aria-label={language === "es" ? "Menú principal" : "Main menu"}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/60 to-transparent z-0" />
        
        <div className={`absolute top-[4.6875rem] left-1/2 -translate-x-1/2 flex items-center gap-2 text-[0.75rem] font-bold text-zinc-500 uppercase tracking-[0.2em] transition-opacity duration-700 pointer-events-none z-[130] ${
            hasInteracted ? "opacity-0" : "opacity-100 animate-pulse"
          }`}
          aria-hidden="true"
        >
          <ChevronLeft size="0.75rem" className="text-orange-500/80" />
          <span>{swipeHint}</span>
          <ChevronRight size="0.75rem" className="text-orange-500/80" />
        </div>

        <div 
          className="absolute inset-0 z-10 pointer-events-auto touch-pan-y cursor-grab active:cursor-grabbing"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onKeyDown={handleCarouselKeyDown}
        >
          <div 
            ref={circleRef}
            className="absolute left-1/2 top-[-44.375rem] w-[50rem] h-[50rem] rounded-full will-change-transform"
            style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
            role="group"
            aria-roledescription="carousel"
            aria-label={language === "es" ? "Carrusel de navegación" : "Navigation carousel"}
          >
            {MOBILE_ITEMS.map((item, i) => {
              const angle = (i - 2) * ANGLE_STEP;
              const isActive = Math.round((rotation * -1) / ANGLE_STEP) + 2 === i;
              
              return (
                <div
                  key={i}
                  role="button"
                  tabIndex={0}
                  aria-label={item.isAction
                    ? `${item.name} — ${language === "es" ? "Cambiar idioma" : "Change language"}`
                    : item.name}
                  aria-current={!item.isAction && pathname === item.href ? "page" : undefined}
                  aria-pressed={item.isAction ? undefined : isActive}
                  className={`absolute top-1/2 left-1/2 flex items-center justify-center font-display tracking-[0.15em] font-bold text-[0.75rem] transition-all duration-300 pointer-events-auto bg-transparent border-0 cursor-pointer ${isActive ? 'text-zinc-900' : 'text-zinc-400 opacity-60'}`}
                  style={{
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(23.125rem) scale(${isActive ? 1.1 : 0.8})`,
                    padding: "0.9375rem",
                  }}
                  onClick={() => activateMobileItem(i)}
                  onKeyDown={(e) => handleItemKeyDown(e, i)}
                >
                  <span className="relative">
                    {item.name}
                    {isActive && pathname === item.href && !item.isAction && (
                      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-orange-500 rounded-full" aria-hidden="true" />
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
