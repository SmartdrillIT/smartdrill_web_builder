import { ReactNode } from "react";

interface InfoLabelProps {
  className?: string;
  align: "left" | "right";
  icon: ReactNode;
  title: string;
  subtitle: string;
  tech: string;
}

export default function InfoLabel({ className, align, icon, title, subtitle, tech }: InfoLabelProps) {
  const isLeft = align === 'left';
  
  return (
    <div className={`z-50 flex items-center gap-3 w-max whitespace-nowrap ${className}`}>
      {/* Línea conectora visible solo en tablets/escritorio */}
      <div className={`hidden sm:block w-10 md:w-16 h-[2px] bg-gradient-to-r ${
        isLeft ? 'from-transparent to-purple-500 order-last' : 'from-purple-500 to-transparent order-first'
      }`} />

      {/* Contenedor de la etiqueta */}
      <div className="p-3 rounded-xl backdrop-blur-2xl border flex items-center gap-4
           bg-black/60 dark:bg-[#0a0a0a]/80 border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.15)]
           hover:border-purple-500 transition-colors duration-300">

          <div className="p-2.5 bg-purple-900/30 text-purple-400 rounded-lg shadow-inner shrink-0">
             {icon}
          </div>

          <div className="text-left">
             <h4 className="text-[11px] font-display font-bold text-white leading-none mb-1.5">{title}</h4>
             <p className="text-[10px] font-tech text-zinc-400 leading-tight mb-2">{subtitle}</p>
             <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-purple-500/10 border border-purple-500/30 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse shrink-0" />
                <span className="text-[8px] font-mono text-purple-300">{tech}</span>
             </div>
          </div>
      </div>
    </div>
  );
}