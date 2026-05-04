'use client';

import { Smartphone, Laptop, Zap, Lock, FileSearch, ShieldCheck } from "lucide-react";
import ServiceCard from "./ServiceCard";
import Reveal from "./Reveal";
import dictionary from "@/lib/dictionary.json";

// Exportamos la interfaz para que ServiceCard la reconozca
export interface ServiceItem {
  icon: any;
  title: string;
  desc: string;
}

export default function ServicesGrid({ lang = "es" }: { lang?: "es" | "en" }) {
  // Acceso al contenido del diccionario
  const content = (dictionary as any)[lang].servicesGrid;
  
  const icons = [Smartphone, Laptop, Zap, Lock, FileSearch, ShieldCheck];

  // Tipamos explícitamente el map para evitar el error de 'any'
  const SERVICES: ServiceItem[] = content.items.map((item: any, index: number) => ({
    ...item,
    icon: icons[index]
  }));

  return (
    <section className="relative w-full">
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tighter text-zinc-900 dark:text-white mb-6">
            {content.title}
          </h2>
          <p className="font-tech text-sm md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed border-l-2 border-zinc-300 dark:border-zinc-800 pl-4 md:border-none md:pl-0">
            {content.description}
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