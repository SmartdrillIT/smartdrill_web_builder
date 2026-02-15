'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Cpu, ChevronRight, Smartphone, Wrench, MessageSquare, ArrowRight } from "lucide-react";

const NAV_ITEMS = [
  { name: "Servicios", href: "/servicios", icon: Wrench, desc: "Reparación y mantenimiento" },
  { name: "Marcas", href: "/marcas", icon: Smartphone, desc: "Soporte multimarca" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
  }, [isOpen]);

  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled || isOpen
          ? "bg-white/80 backdrop-blur-md dark:bg-zinc-950/80 border-b border-zinc-200/50 dark:border-zinc-800/50 shadow-sm"
          : "bg-transparent border-b border-transparent py-2"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        
        {/* LOGO - Ligeramente mejorado para PC */}
        <Link href="/" className="z-50 flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white transition-all duration-300 group-hover:bg-emerald-600 group-active:scale-95 dark:bg-white dark:text-black shadow-lg shadow-zinc-900/10">
            <Cpu size={22} strokeWidth={2.5} className="transition-transform duration-500 group-hover:rotate-180" />
          </div>
          <span className="text-xl font-black tracking-tight text-zinc-900 dark:text-white group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">
            TechFix
          </span>
        </Link>

        {/* --- DESKTOP NAV MEJORADO --- */}
        <nav className="hidden md:flex items-center gap-2">
          {NAV_ITEMS.map((item) => {
             const Icon = item.icon;
             const isActive = pathname === item.href;
             
             return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 ease-out border border-transparent ${
                  isActive
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20" 
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-white hover:border-zinc-200 hover:shadow-sm dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800 dark:hover:border-zinc-700"
                }`}
              >
                {/* Icono visible en Desktop con animación */}
                <Icon 
                  size={16} 
                  className={`transition-transform duration-300 ${
                    isActive ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-400 group-hover:text-emerald-500 group-hover:scale-110"
                  }`} 
                />
                {item.name}
              </Link>
            );
          })}

          <div className="mx-4 h-6 w-[1px] bg-zinc-200 dark:bg-zinc-800" />
          
          <Link
            href="/contacto"
            className="group relative ml-2 flex items-center gap-2 overflow-hidden rounded-full bg-zinc-900 px-6 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-600/30 hover:-translate-y-0.5 active:scale-95 dark:bg-white dark:text-zinc-900 dark:hover:bg-emerald-400"
          >
            <span>Contacto</span>
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </nav>

        {/* BOTÓN MÓVIL (Sin cambios) */}
        <button
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900 active:scale-90 transition-all dark:bg-zinc-800 dark:text-white md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* --- MENÚ MÓVIL (ORIGINAL - SIN CAMBIOS) --- */}
      <div
        className={`fixed inset-0 z-40 bg-zinc-950/20 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`fixed right-0 top-0 z-40 h-screen w-[85%] max-w-sm bg-white p-6 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] dark:bg-zinc-900 md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full pt-20">
          <p className="mb-6 px-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
            Navegación
          </p>
          
          <div className="space-y-3">
            {NAV_ITEMS.map((item, i) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-4 rounded-2xl p-4 transition-all active:scale-[0.98] ${
                    pathname === item.href 
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400" 
                    : "bg-zinc-50 text-zinc-900 dark:bg-zinc-800/50 dark:text-white"
                  }`}
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    pathname === item.href ? "bg-white dark:bg-zinc-800" : "bg-white shadow-sm dark:bg-zinc-700"
                  }`}>
                    <Icon size={22} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg font-bold leading-tight">{item.name}</span>
                    <span className="text-xs opacity-60 font-medium">{item.desc}</span>
                  </div>
                  <ChevronRight size={18} className="ml-auto opacity-30" />
                </Link>
              );
            })}
          </div>

          {/* CTA SECCIÓN */}
          <div className="mt-auto pb-10">
            <Link
              href="/contacto"
              className="flex w-full flex-col gap-1 rounded-3xl bg-emerald-600 p-6 text-white shadow-xl shadow-emerald-600/20 active:scale-[0.97] transition-transform"
            >
              <div className="flex items-center justify-between">
                <MessageSquare size={28} fill="currentColor" className="opacity-20" />
                <div className="rounded-full bg-white/20 p-2">
                  <ChevronRight size={20} />
                </div>
              </div>
              <span className="mt-4 text-xl font-bold">¿Necesitas ayuda?</span>
              <span className="text-sm font-medium opacity-80">Habla con un técnico especializado</span>
            </Link>
            
            <p className="mt-8 text-center text-[11px] font-medium text-zinc-400">
              © {new Date().getFullYear()} TECHFIX • EST. 2024
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}