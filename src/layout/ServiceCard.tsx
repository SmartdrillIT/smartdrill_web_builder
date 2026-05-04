import { Plus } from "lucide-react";
import { ServiceItem } from "./ServicesGrid";

export default function ServiceCard({ service }: { service: ServiceItem }) { 
  const Icon = service.icon;
  
  return (
    <div className="group relative h-full bg-zinc-100 dark:bg-[#0a0a0a] border border-zinc-300 dark:border-zinc-800 hover:border-purple-500/50 dark:hover:border-purple-500/50 transition-all duration-300 p-6 md:p-8 flex flex-col justify-between overflow-hidden">
      
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <Plus className="absolute top-2 right-2 text-zinc-400/30 w-3 h-3" />
      <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-purple-500 group-hover:w-full transition-all duration-500 ease-out" />

      <div className="relative z-10 mb-8 flex justify-between items-start">
        <div className="w-12 h-12 flex items-center justify-center bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-purple-600 dark:text-purple-400 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300 shadow-lg">
            <Icon size={20} strokeWidth={1.5} />
        </div>
      </div>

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