'use client';

import { useEffect, useRef, useState } from "react";
import { Smartphone, Laptop, Zap, Lock, FileSearch, ShieldCheck } from "lucide-react";

// 1. Tipado fuerte para los datos
interface ServiceItem {
  title: string;
  desc: string;
  icon: React.ElementType;
}

const SERVICES: ServiceItem[] = [
  { 
    title: "Reparación de celulares", 
    desc: "Diagnóstico y reparación para todas las marcas y modelos.",
    icon: Smartphone 
  },
  { 
    title: "Computadoras y laptops", 
    desc: "Mantenimiento de hardware, software y optimización.",
    icon: Laptop 
  },
  { 
    title: "Cambio de pin de carga", 
    desc: "Soldadura de precisión con repuestos de alta calidad.",
    icon: Zap 
  },
  { 
    title: "Correo Google", 
    desc: "Si te olvidaste tu cuenta te ayudamos a recuperarla.",
    icon: Lock 
  },
  { 
    title: "Diagnóstico rápido", 
    desc: "Evaluación profesional detallada sin compromiso.",
    icon: FileSearch 
  },
  { 
    title: "Garantía de servicio", 
    desc: "Respaldo total en cada una de nuestras reparaciones.",
    icon: ShieldCheck 
  },
];

export default function ServicesGrid() {
  return (
    <section className="relative overflow-hidden bg-zinc-50 py-24 dark:bg-zinc-950">
      {/* Fondo decorativo sutil (opcional) */}
      {/* <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div> */}

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
            ¿Qué hacemos?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            Soluciones tecnológicas integrales. Desde reparaciones complejas hasta mantenimiento preventivo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            // Añadimos un delay basado en el índice para el efecto cascada
            <Reveal key={s.title} delay={i * 100}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// 2. Extracción de la tarjeta para limpieza y mejores efectos hover
function ServiceCard({ service }: { service: ServiceItem }) {
  const Icon = service.icon;
  
  return (
    <div className="group relative h-full rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
        <Icon size={24} strokeWidth={2} />
      </div>
      <h3 className="mb-2 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
        {service.title}
      </h3>
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {service.desc}
      </p>
    </div>
  );
}

// 3. Componente Reveal optimizado
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element); // Dejar de observar una vez animado
        }
      },
      { threshold: 0.2, rootMargin: "50px" }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transform: isVisible ? "translateY(0)" : "translateY(24px)",
        opacity: isVisible ? 1 : 0,
        transition: `all 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}ms`, // Añadido delay dinámico
      }}
    >
      {children}
    </div>
  );
}