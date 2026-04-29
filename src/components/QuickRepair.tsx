'use client';

import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, X, Smartphone, ChevronRight, MessageCircle,
  Battery, Plug, Camera, Speaker, Droplets, HelpCircle,
  Check, PenLine
} from "lucide-react";
import { MODELS } from "../lib/data";

// --- TIPOS ---
interface Model {
  name: string;
  year: number;
  image: string;
  brand?: string;
}

interface RepairOption {
  id: string;
  label: string;
  icon: any;
}

const REPAIR_OPTIONS: RepairOption[] = [
  { id: 'pantalla', label: 'Pantalla Quebrada', icon: Smartphone },
  { id: 'bateria', label: 'Cambio de Batería', icon: Battery },
  { id: 'puerto', label: 'Pin de Carga', icon: Plug },
  { id: 'camara', label: 'Cámaras Dañadas', icon: Camera },
  { id: 'altavoz', label: 'Altavoz / Audio', icon: Speaker },
  { id: 'mojado', label: 'Equipo Mojado', icon: Droplets },
  { id: 'otros', label: 'Otros Problemas', icon: HelpCircle },
];

const TOP_BRANDS = [
  { name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
  { name: "", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Samsung_wordmark.svg" },
  { name: "Xiaomi", logo: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg" },
  { name: "Huawei", logo: "/marcas/Huawei.jpg" },
  { name: "Motorola", logo: "/marcas/MOTOROLA.png" },
];

export default function QuickRepair() {
  const [search, setSearch] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [activeModel, setActiveModel] = useState<Model | null>(null);
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);
  const [customIssue, setCustomIssue] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  // Cerrar sugerencias al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Bloquear scroll cuando el modal está abierto
  useEffect(() => {
    if (activeModel) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [activeModel]);

  // Filtrar modelos para el buscador
  const suggestions = useMemo(() => {
    if (search.length < 2) return [];
    const term = search.toLowerCase();
    const results: Model[] = [];
    
    Object.entries(MODELS).forEach(([brand, models]) => {
      models.forEach(model => {
        if (model.name.toLowerCase().includes(term) || brand.toLowerCase().includes(term)) {
          results.push({ ...model, brand });
        }
      });
    });
    
    // Aumentamos a 15 para que el scroll tenga sentido
    return results.slice(0, 15);
  }, [search]);

  const toggleIssue = (id: string) => {
    setSelectedIssues(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleWhatsApp = () => {
    if (!activeModel) return;
    const phone = "5930987980898"; 
    
    const issuesList = selectedIssues
      .map(id => REPAIR_OPTIONS.find(opt => opt.id === id)?.label)
      .filter(Boolean) as string[];

    let issuesText = "";
    if (issuesList.length > 0) {
      issuesText += issuesList.map(issue => `- ${issue}`).join("\n");
    }
    
    if (customIssue.trim() !== "") {
      issuesText += issuesText ? `\n- Detalle adicional: ${customIssue.trim()}` : `- Detalle adicional: ${customIssue.trim()}`;
    }

    if (!issuesText) {
      issuesText = "- Revisión técnica general";
    }

    const message = `Hola! Me gustaría cotizar el arreglo de un: *${activeModel.brand} ${activeModel.name}*

 *Problemas detectados:*${issuesText}

¿Me podrían dar un precio estimado? Gracias!`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 relative z-[60]" ref={containerRef}>
      {/* BUSCADOR */}
      <div className="relative group">
        <div className={`
          relative flex items-center bg-white dark:bg-zinc-900 border-2 transition-all duration-300 rounded-2xl overflow-hidden shadow-2xl
          ${isFocused ? 'border-purple-500 ring-4 ring-purple-500/10' : 'border-zinc-200 dark:border-zinc-800'}
        `}>
          <div className="pl-6 text-zinc-400">
            <Search className="w-6 h-6" />
          </div>
          <input
            type="text"
            placeholder="Consulta por tu modelo y marca... (Ej: iPhone..., Samsung...)"
            className="w-full py-5 px-4 bg-transparent outline-none text-zinc-900 dark:text-white font-medium text-lg placeholder:text-zinc-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setIsFocused(true)}
          />
          {search && (
            <button 
              onClick={() => setSearch("")}
              className="pr-6 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* SUGERENCIAS CON SCROLL */}
        <AnimatePresence>
          {isFocused && suggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              // Se agregó overflow-y-auto y max-h-80
              className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-y-auto max-h-80 z-50 custom-scrollbar"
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
                    className="w-full flex items-center gap-4 p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-xl transition-colors text-left group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-zinc-100 dark:bg-zinc-800 p-1 flex items-center justify-center shrink-0">
                      <img src={model.image} alt={model.name} className="max-w-full max-h-full object-contain" />
                    </div>
                    <div className="flex-1">
                      <span className="block font-bold text-zinc-900 dark:text-white group-hover:text-purple-600 transition-colors">
                        {model.name}
                      </span>
                      <span className="text-xs text-zinc-500 uppercase tracking-wider font-bold">
                        {model.brand} • {model.year}
                      </span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-zinc-300 group-hover:text-purple-500 transition-colors" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ACCESOS DIRECTOS DE MARCAS */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
        <span className="text-zinc-500 dark:text-zinc-400 font-tech text-xs uppercase tracking-widest mr-2">O selecciona por marca:</span>
        {TOP_BRANDS.map((brand) => (
          <button
            key={brand.name}
            onClick={() => window.location.href = `/marcas?brand=${brand.name}`}
            className="flex items-center gap-2 px-4 py-2 bg-white/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-full hover:border-purple-500 hover:bg-white dark:hover:bg-zinc-900 transition-all group shadow-sm"
          >
            <img src={brand.logo} alt={brand.name} className="h-4 w-auto grayscale group-hover:grayscale-0 transition-all dark:invert" />
            <span className="text-sm font-bold text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white">
              {brand.name}
            </span>
          </button>
        ))}
        <button 
          onClick={() => window.location.href = '/marcas'}
          className="text-sm font-bold text-purple-600 dark:text-purple-400 hover:underline px-2"
        >
          Ver todas
        </button>
      </div>

      {/* --- MODAL DE DETALLES DE MODELO --- */}
      <AnimatePresence>
        {activeModel && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
              onClick={() => setActiveModel(null)} 
              className="absolute inset-0 bg-zinc-900/80 backdrop-blur-md cursor-pointer" 
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 30 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative flex flex-col md:flex-row w-full max-w-4xl overflow-hidden rounded-[2.5rem] bg-white shadow-2xl dark:bg-zinc-950 max-h-[90vh] md:max-h-[650px] z-[110] border border-zinc-100 dark:border-zinc-800"
            >
              <button 
                onClick={() => setActiveModel(null)} 
                className="absolute right-5 top-5 z-20 rounded-full bg-zinc-100/80 p-2.5 text-zinc-500 hover:bg-red-100 hover:text-red-600 dark:bg-zinc-800/80 dark:text-zinc-400 dark:hover:bg-red-900/50 dark:hover:text-red-400 backdrop-blur-md transition-all"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Lado Izquierdo: Imagen */}
              <div className="relative hidden md:flex w-full md:w-2/5 flex-col items-center justify-center bg-zinc-50 p-8 dark:bg-zinc-900/50 overflow-hidden border-r border-zinc-100 dark:border-zinc-800">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-100/40 via-transparent to-transparent dark:from-purple-900/20" />
                <div className="relative z-10 text-center w-full">
                  <motion.img 
                    initial={{ y: 20, scale: 0.9, opacity: 0 }} 
                    animate={{ y: 0, scale: 1, opacity: 1 }} 
                    src={activeModel.image} alt={activeModel.name} 
                    className="h-64 w-auto object-contain drop-shadow-2xl mx-auto" 
                  />
                  <div className="mt-8">
                    <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight">{activeModel.name}</h3>
                    <p className="text-purple-600 dark:text-purple-400 font-bold mt-1 uppercase tracking-widest text-xs">{activeModel.brand}</p>
                  </div>
                </div>
              </div>

              {/* Lado Derecho: Opciones */}
              <div className="flex-1 flex flex-col p-6 md:p-10 overflow-y-auto custom-scrollbar bg-white dark:bg-zinc-950">
                <div className="mb-8">
                  <h4 className="text-xl font-black text-zinc-900 dark:text-white mb-2 uppercase tracking-tight">¿Qué le sucede a tu equipo?</h4>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm">Selecciona uno o varios problemas para tu cotización.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {REPAIR_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const isSelected = selectedIssues.includes(option.id);
                    return (
                      <button
                        key={option.id}
                        onClick={() => toggleIssue(option.id)}
                        className={`
                          flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-300 text-left
                          ${isSelected 
                            ? 'border-purple-600 bg-purple-50/50 dark:bg-purple-900/20 ring-4 ring-purple-600/10' 
                            : 'border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-white dark:bg-zinc-900/50'}
                        `}
                      >
                        <div className={`
                          p-2.5 rounded-xl transition-colors
                          ${isSelected ? 'bg-purple-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400'}
                        `}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className={`text-sm font-bold transition-colors ${isSelected ? 'text-purple-900 dark:text-white' : 'text-zinc-700 dark:text-zinc-300'}`}>
                          {option.label}
                        </span>
                        {isSelected && <Check className="ml-auto h-5 w-5 text-purple-600" />}
                      </button>
                    );
                  })}
                </div>

                <div className="mb-8">
                   <div className="flex items-center gap-2 mb-3 text-zinc-900 dark:text-white">
                      <PenLine className="h-4 w-4" />
                      <span className="text-sm font-black uppercase tracking-wider">Otro problema o detalle</span>
                   </div>
                   <textarea 
                      placeholder="Ej: Se calienta mucho, no funciona el sensor de proximidad..."
                      value={customIssue}
                      onChange={(e) => setCustomIssue(e.target.value)}
                      className="w-full min-h-[100px] rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border-2 border-zinc-100 dark:border-zinc-800 p-4 text-sm focus:border-purple-500 focus:bg-white dark:focus:bg-zinc-900 transition-all outline-none text-zinc-800 dark:text-zinc-200"
                   />
                </div>

                <div className="mt-auto flex flex-col gap-4">
                   <button 
                      onClick={handleWhatsApp}
                      className="w-full flex items-center justify-center gap-3 bg-zinc-900 dark:bg-white text-white dark:text-black py-5 rounded-[1.5rem] font-black uppercase tracking-widest hover:scale-[1.02] transition-all shadow-xl shadow-purple-500/10 active:scale-95 group"
                   >
                      <MessageCircle className="h-5 w-5" />
                      Cotizar por WhatsApp
                      <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                   </button>
                   <p className="text-center text-[10px] text-zinc-400 font-medium uppercase tracking-tighter">
                      Te redirigiremos a nuestro chat oficial de soporte técnico
                   </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}