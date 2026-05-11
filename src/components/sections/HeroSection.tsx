"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  X,
  Search,
  Smartphone,
  Cpu,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

import { MODELS } from "../../lib/data";
import RepairModal from "../../layout/RepairModal";

export default function TechCommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [activeModel, setActiveModel] = useState<any>(null);
  const [hideOnFooter, setHideOnFooter] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const currentScroll = window.innerHeight + window.scrollY;

      if (!isOpen) {
        setHideOnFooter(currentScroll > scrollHeight - 150);
      } else {
        setHideOnFooter(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  const filteredResults = useMemo(() => {
    const term = inputValue.toLowerCase().trim();
    if (term === "") {
      return [
        {
          id: 's1', type: 'service', title: 'Servicios',
          subtitle: 'Todas nuestras opciones de reparación', icon: <Cpu size={16} className="md:w-[18px] md:h-[18px]" />,
          color: 'bg-purple-500/20 text-purple-400', href: '/servicios'
        },
        {
          id: 's2', type: 'service', title: 'Marcas',
          subtitle: 'Especialistas en Apple y Android', icon: <ShieldCheck size={16} className="md:w-[18px] md:h-[18px]" />,
          color: 'bg-emerald-500/20 text-emerald-400', href: '/marcas'
        }
      ];
    }
    const results: any[] = [];
    Object.entries(MODELS).forEach(([brand, models]: [string, any[]]) => {
      models.forEach((model) => {
        if (model.name.toLowerCase().includes(term) || brand.toLowerCase().includes(term)) {
          results.push({
            id: `${brand}-${model.name}`,
            type: 'model',
            title: model.name,
            subtitle: `${brand} • ${model.year}`,
            icon: <Smartphone size={16} className="md:w-[18px] md:h-[18px]" />,
            color: 'bg-blue-500/20 text-blue-400',
            rawModel: { ...model, brand }
          });
        }
      });
    });
    return results.slice(0, 8);
  }, [inputValue]);

  return (
    <>
      <motion.div
        ref={containerRef}
        initial={false}
        animate={hideOnFooter ? "hidden" : isOpen ? "open" : "visible"}
        variants={{
          hidden: {
            // Ancho matemático: 48px del interior + 12px de padding (p-1.5) = 60px. Círculo perfecto.
            width: "60px",
            scale: 0,
            opacity: 0,
            y: 20,
            transition: {
              width: { duration: 0.3, ease: "easeInOut" },
              scale: { duration: 0.3, delay: 0.3, ease: "backIn" },
              opacity: { duration: 0.2, delay: 0.4 },
              y: { duration: 0.3, delay: 0.3 }
            }
          },
          visible: {
            width: "100%",
            scale: 1,
            opacity: 1,
            y: 0,
            transition: {
              scale: { duration: 0.4, ease: "backOut" },
              opacity: { duration: 0.2 },
              y: { duration: 0.4 },
              width: { duration: 0.5, delay: 0.3, type: "spring", stiffness: 200, damping: 25 }
            }
          },
          open: {
            width: "100%",
            scale: 1.02,
            opacity: 1,
            y: -20,
            transition: { type: "spring", stiffness: 300, damping: 30 }
          }
        }}
        className="fixed bottom-4 md:bottom-10 left-1/2 -translate-x-1/2 z-[90] max-w-[92%] md:max-w-2xl w-full font-sans flex justify-center"
      >
        <div className="relative group w-full">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-orange-600/20 rounded-[2rem] md:rounded-[2.6rem] blur-xl md:blur-2xl opacity-40 group-hover:opacity-70 transition duration-1000"></div>

          <motion.div
            layout
            className="relative w-full bg-zinc-950/70 backdrop-blur-[30px] rounded-[2rem] md:rounded-[2.5rem] shadow-[0_25px_80px_rgba(0,0,0,0.7)] border border-white/10 overflow-hidden"
          >
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-b border-white/5"
                >
                  <div className="p-4 md:p-6 pb-2 flex justify-between items-center">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
                      Smart Drill • {inputValue ? 'Resultados' : 'Sugeridos'}
                    </h2>
                    <button onClick={() => setIsOpen(false)} className="p-1.5 md:p-2 text-zinc-500 hover:text-white transition-colors">
                      <X size={16} className="md:w-[18px] md:h-[18px]"/>
                    </button>
                  </div>

                  <div className="p-2 md:p-4 pt-0 max-h-[300px] md:max-h-[350px] overflow-y-auto scrollbar-hide">
                    {filteredResults.map((result: any) => (
                      <div
                        key={result.id}
                        onClick={() => {
                          if (result.type === 'service' && result.href) {
                            router.push(result.href);
                          } else {
                            setActiveModel(result.rawModel);
                          }
                          setIsOpen(false);
                        }}
                        className="flex items-center justify-between p-3 md:p-4 hover:bg-white/5 rounded-[1.5rem] md:rounded-[2rem] cursor-pointer group/item transition-all mb-1 md:mb-1.5 border border-transparent hover:border-white/10"
                      >
                        <div className="flex items-center gap-3 md:gap-4">
                          <div className={`p-2 md:p-3 rounded-xl md:rounded-2xl ${result.color} backdrop-blur-md shadow-inner`}>
                            {result.icon}
                          </div>
                          <div>
                            <h3 className="text-[13px] md:text-sm font-bold text-zinc-100">{result.title}</h3>
                            <p className="text-[10px] md:text-[11px] text-zinc-400 font-medium">{result.subtitle}</p>
                          </div>
                        </div>
                        <ChevronRight size={14} className="md:w-[16px] md:h-[16px] text-zinc-600 group-hover/item:text-orange-500 transition-all" />
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* SECCIÓN REESTRUCTURADA: Garantiza el centrado perfecto del icono */}
            <div className="p-1.5">
              <div className={`flex items-center justify-center bg-zinc-900/50 rounded-[1.4rem] md:rounded-[1.8rem] border transition-all duration-500 w-full overflow-hidden ${isOpen ? 'border-orange-500/40 bg-zinc-800/60' : 'border-white/5'}`}>
                
                {/* 1. Contenedor de la Lupa (Caja Fija). Siempre mide 48px */}
                <div className="w-[48px] h-[48px] flex items-center justify-center shrink-0 text-zinc-400">
                  <Search size={18} className={`md:w-5 md:h-5 ${isOpen ? "text-orange-500" : ""}`} />
                </div>
                
                {/* 2. Contenedor del Input (Elástico). Al encogerse el padre a 60px, este div pasa a medir 0px exactos ocultando el input y sus márgenes */}
                <div className="flex-1 overflow-hidden h-full flex items-center">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onFocus={() => setIsOpen(true)}
                    placeholder="Busca tu dispositivo para reparar..."
                    className="w-full bg-transparent border-none outline-none text-[13px] md:text-[15px] text-zinc-100 py-3 pr-4 font-semibold placeholder:text-zinc-500 whitespace-nowrap"
                  />
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <RepairModal activeModel={activeModel} onClose={() => setActiveModel(null)} />
    </>
  );
}