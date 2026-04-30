'use client';

import { useEffect, useRef, useState } from "react";
import { Smartphone, Laptop, Zap, Lock, FileSearch, ShieldCheck, Plus } from "lucide-react";

// 1. Tipado fuerte para los datos (CONTENIDO INTACTO)
interface ServiceItem {
  title: string;
  desc: string;
  icon: React.ElementType;
}
//JSON no constante para servicios 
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
    <section className="relative w-full">
      {/* El fondo lo maneja la página principal, aquí dejamos transparente para ver la grilla */}
      
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-4 opacity-50">
             
             
             
          </div>
          
          <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tighter text-zinc-900 dark:text-white mb-6">
            ¿Qué hacemos?
          </h2>
          
          <p className="font-tech text-sm md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed border-l-2 border-zinc-300 dark:border-zinc-800 pl-4 md:border-none md:pl-0">
            Soluciones tecnológicas integrales. Desde reparaciones complejas hasta mantenimiento preventivo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 50}>
              <ServiceCard service={s}/>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// 2. Tarjeta rediseñada estilo "Tech Module"
function ServiceCard({ service }: { service: ServiceItem }) { 
  const Icon = service.icon;
  // Formato número estilo "01", "02"...
  // const num = (index + 1).toString().padStart(2, '0');
  
  return (
    <div className="group relative h-full bg-zinc-100 dark:bg-[#0a0a0a] border border-zinc-300 dark:border-zinc-800 hover:border-purple-500/50 dark:hover:border-purple-500/50 transition-all duration-300 p-6 md:p-8 flex flex-col justify-between overflow-hidden">
      
      {/* Decoración Hover: Gradiente sutil */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      {/* Decoración esquinas */}
      <Plus className="absolute top-2 right-2 text-zinc-400/30 w-3 h-3" />
      <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-purple-500 group-hover:w-full transition-all duration-500 ease-out" />

      {/* Header de la tarjeta */}
      <div className="relative z-10 mb-8 flex justify-between items-start">
        <div className="w-12 h-12 flex items-center justify-center bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-purple-600 dark:text-purple-400 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300 shadow-lg">
            <Icon size={20} strokeWidth={1.5} />
        </div>
        {/* <span className="font-display text-4xl font-bold text-zinc-200 dark:text-zinc-800 group-hover:text-purple-500/10 transition-colors select-none">
            {num}
        </span> */}
      </div>

      {/* Contenido */}
      <div className="relative z-10">
        <h3 className="mb-3 text-lg font-display font-bold uppercase tracking-wide text-zinc-900 dark:text-zinc-100">
          {service.title}
        </h3>
        <p className="font-tech text-xs md:text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          {service.desc}
        </p>
      </div>
    </div>
  );
}

// 3. Componente Reveal (Lógica optimizada, estilo intacto)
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
          observer.unobserve(element);
        }
      },
      { threshold: 0.1, rootMargin: "20px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        opacity: isVisible ? 1 : 0,
        // Curva bezier más "mecánica/robótica"
        transition: `all 600ms cubic-bezier(0.21, 1.02, 0.73, 1) ${delay}ms`, 
      }}
    >
      {children}
    </div>
  );
}