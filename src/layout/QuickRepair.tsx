'use client';

import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, X, Smartphone, ChevronRight, MessageCircle,
  Battery, Plug, Camera, Speaker, Droplets, HelpCircle,
  Check, PenLine
} from "lucide-react";
import { MODELS } from "../lib/data";
import BrandPills from "./BrandPills";
import RepairModal from "./RepairModal";

export default function QuickRepair() {
  const [search, setSearch] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [activeModel, setActiveModel] = useState<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    if (search.length < 2) return [];
    const term = search.toLowerCase();
    const results: any[] = [];
    
    Object.entries(MODELS).forEach(([brand, models]: any) => {
      models.forEach((model: any) => {
        if (model.name.toLowerCase().includes(term) || brand.toLowerCase().includes(term)) {
          results.push({ ...model, brand });
        }
      });
    });
    return results.slice(0, 15);
  }, [search]);

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 md:mt-12 relative z-[60] px-2" ref={containerRef}>
      <div className="relative group">
        <div className={`
          relative flex items-center bg-white dark:bg-zinc-900 border-2 transition-all duration-300 rounded-xl md:rounded-2xl overflow-hidden shadow-xl md:shadow-2xl
          ${isFocused ? 'border-purple-500 ring-4 ring-purple-500/10' : 'border-zinc-200 dark:border-zinc-800'}
        `}>
          <div className="pl-4 md:pl-6 text-zinc-400">
            <Search className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <input
            type="text"
            placeholder="Consulta por tu modelo y marca..."
            className="w-full py-3 md:py-5 px-3 md:px-4 bg-transparent outline-none text-zinc-900 dark:text-white font-medium text-base md:text-lg placeholder:text-zinc-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setIsFocused(true)}
          />
          {search && (
            <button onClick={() => setSearch("")} className="pr-4 md:pr-6 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200">
              <X className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          )}
        </div>

        <AnimatePresence>
          {isFocused && suggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl md:rounded-2xl shadow-xl md:shadow-2xl overflow-y-auto max-h-60 md:max-h-80 z-50 custom-scrollbar"
            >
              <div className="p-2">
                {suggestions.map((model, idx) => (
                  <button
                    key={`${model.brand}-${model.name}-${idx}`}
                    onClick={() => {
                      setActiveModel(model);
                      setIsFocused(false);
                      setSearch("");
                    }}
                    className="w-full flex items-center gap-3 md:gap-4 p-2 md:p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg md:rounded-xl transition-colors text-left group"
                  >
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-zinc-100 dark:bg-zinc-800 p-1 flex items-center justify-center shrink-0">
                      <img src={model.image} alt={model.name} className="max-w-full max-h-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block font-bold text-zinc-900 dark:text-white group-hover:text-purple-600 truncate">
                        {model.name}
                      </span>
                      <span className="text-xs text-zinc-500 uppercase tracking-wider font-bold">
                        {model.brand} • {model.year}
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-zinc-300 group-hover:text-purple-500 shrink-0" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BrandPills />

      <RepairModal 
        activeModel={activeModel} 
        onClose={() => setActiveModel(null)} 
      />
    </div>
  );
}