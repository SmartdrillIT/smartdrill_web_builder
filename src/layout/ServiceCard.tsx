'use client';
import { Plus } from "lucide-react";
import { ServiceItem } from "./ServicesGrid";
import { motion } from "framer-motion";

export default function ServiceCard({ service, index }: { service: ServiceItem, index: number }) { 
  const Icon = service.icon;
  
  return (
    <motion.div 
      // Efecto de entrada tipo Apple: escala y opacidad
      initial={{ opacity: 0.5, scale: 0.9, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false, amount: 0.5 }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 25,
        delay: 0.1 
      }}
      className="group relative h-[450px] md:h-full bg-zinc-100 dark:bg-[#0a0a0a] border border-zinc-300 dark:border-zinc-800 hover:border-orange-500/50 transition-all duration-500 p-8 flex flex-col justify-between overflow-hidden rounded-3xl md:rounded-none"
    >
      {/* Background Gradient similar al video */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-orange-500/10 opacity-50" />
      
      <Plus className="absolute top-4 right-4 text-zinc-400/30 w-4 h-4" />
      
      {/* Línea animada inferior */}
      <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-orange-500 group-hover:w-full transition-all duration-700 ease-in-out" />

      <div className="relative z-10 mb-8">
        <div className="w-14 h-14 flex items-center justify-center bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-orange-500 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all duration-500 rounded-2xl shadow-xl">
            <Icon size={24} strokeWidth={1.5} />
        </div>
      </div>

      <div className="relative z-10">
        <span className="text-[10px] font-black tracking-[0.3em] text-orange-500 uppercase mb-2 block">
          Servicio 0{index + 1}
        </span>
        <h3 className="mb-4 text-2xl md:text-xl font-display font-bold uppercase tracking-tight text-zinc-900 dark:text-zinc-100 leading-none">
          {service.title}
        </h3>
        <p className="font-tech text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          {service.desc}
        </p>
      </div>

      {/* Brillo sutil al hacer hover */}
      <div className="absolute -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:animate-[shimmer_2s_infinite] opacity-0 group-hover:opacity-100" />
    </motion.div>
  );
}