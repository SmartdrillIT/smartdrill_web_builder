'use client';

import Link from "next/link";
import { Facebook, Instagram, MessageCircle, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black">
      <div className="mx-auto max-w-6xl px-6 py-12">
        
        {/* SECCIÓN PRINCIPAL: COLUMNAS */}
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-3">
          
          {/* Columna 1: Marca y Propuesta */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-zinc-900 dark:bg-white" />
              <span className="text-base font-bold text-zinc-900 dark:text-white">TechFix</span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              Especialistas en reanimar tu tecnología. Calidad, rapidez y garantía en cada reparación de celulares y computadoras.
            </p>
          </div>

          {/* Columna 2: Enlaces de interés */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              Navegación
            </h4>
            <nav className="flex flex-col gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <Link href="/servicios" className="hover:text-blue-600 transition-colors">Servicios</Link>
              <Link href="/marcas" className="hover:text-blue-600 transition-colors">Marcas Soportadas</Link>
              <Link href="/contacto" className="hover:text-blue-600 transition-colors">Solicitar Presupuesto</Link>
            </nav>
          </div>

          {/* Columna 3: Contacto Directo */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              Contacto
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-zinc-500 dark:text-zinc-400">
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-zinc-400" />
                <span>Av. Principal 123, Ciudad</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-zinc-400" />
                <span>+123 456 7890</span>
              </li>
              <li className="flex gap-4 pt-2">
                <Link href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                  <Instagram size={20} />
                </Link>
                <Link href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                  <Facebook size={20} />
                </Link>
                <Link href="#" className="text-green-600 hover:text-green-500 transition-colors">
                  <MessageCircle size={20} />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* SECCIÓN INFERIOR: COPYRIGHT */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-zinc-100 pt-8 dark:border-zinc-800 md:flex-row">
          <p className="text-xs text-zinc-500 dark:text-zinc-500">
            © {currentYear} TechFix Servicio Técnico. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-xs text-zinc-400">
            <Link href="/privacidad" className="hover:underline">Privacidad</Link>
            <Link href="/terminos" className="hover:underline">Términos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}