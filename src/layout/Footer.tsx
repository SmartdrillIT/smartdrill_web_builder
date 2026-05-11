'use client';

import Link from "next/link";
import { Facebook, Instagram, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();
  const content = t("footer");

  return (
    <footer className="relative border-t border-white/5 bg-[#111110] transition-colors duration-500 font-sans antialiased">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 pb-12 md:pb-16">
          
          {/* Columna Branding - Logo y Texto Reforzados */}
          <div className="lg:col-span-2 flex flex-col items-center lg:items-start gap-6 text-center lg:text-left">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-5">
              <img 
                src="/logosmartdrillV2.png" 
                alt="Smart Drill" 
                className="h-16 md:h-14 w-auto object-contain transition-transform hover:scale-105" 
              />
              <span className="text-4xl md:text-3xl font-bold tracking-tighter text-white">
                Smart<span className="text-zinc-500">Drill</span>
              </span>
            </div>
            
            <p className="text-base leading-relaxed text-zinc-400 max-w-sm font-light">
              {content.about}
            </p>
            
            <div className="flex gap-6 md:gap-5">
              {[
                { icon: <Instagram size={22} />, href: "#" },
                { icon: <Facebook size={22} />, href: "#" },
                { icon: <MessageCircle size={22} />, href: "https://wa.me/0987980898" },
              ].map((social, i) => (
                <Link 
                  key={i} 
                  href={social.href} 
                  className="text-zinc-500 hover:text-white transition-all duration-300 hover:-translate-y-1"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Columna Navegación - Adaptada a 2 columnas en móvil */}
          <div className="flex flex-col items-center lg:items-end lg:col-start-4 gap-8 text-center lg:text-right">
  <nav className="flex flex-col items-center lg:items-end gap-3 text-[14px] font-medium text-zinc-400">
    <Link href="/servicios" className="hover:text-white transition-colors tracking-wide">Servicios</Link>
    <Link href="/marcas" className="hover:text-white transition-colors tracking-wide">Marcas</Link>
    <Link href="#" className="hover:text-white transition-colors tracking-wide">Newsletter</Link>
    <Link href="https://wa.me/0987980898" className="hover:text-white transition-colors tracking-wide">Contacto</Link>
  </nav>
  
  {/* Eliminamos las clases de col-span ya que no usamos grid */}
  <div>
    <p className="text-[12px] text-zinc-600 tracking-tighter">
      © {currentYear} Smart Drill
    </p>
  </div>
</div>
        </div>

        {/* Barra inferior de créditos */}
        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-8 md:flex-row">
          <div className="flex gap-8 text-[10px] font-medium text-zinc-600 uppercase tracking-[0.2em]">
            <Link href="/privacidad" className="hover:text-zinc-400 transition-colors">{content.links.privacy}</Link>
            <Link href="/terminos" className="hover:text-zinc-400 transition-colors">{content.links.terms}</Link>
          </div>
          
          <div className="flex items-center gap-2 opacity-40 hover:opacity-100 transition-opacity">
            <span className="text-[9px] font-medium text-zinc-500 uppercase tracking-tighter">Powered by</span>
            <span className="text-[10px] font-bold text-white tracking-widest">EQUAFORCE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}