'use client';

import { useMemo, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import anime from "animejs";
import { 
  Search, ChevronRight, X, Check, MessageCircle, 
  Smartphone, Battery, Plug, Camera, Speaker, 
  Droplets, HelpCircle, ArrowLeft, PenLine
} from "lucide-react";
// Asegúrate de que esta ruta sea correcta en tu proyecto
import { MODELS } from "../../lib/data"; 

// --- TIPOS ---
interface Model {
  name: string;
  year: number;
  image: string;
}

interface Brand {
  name: string;
  color: string;
  hover: string;
  tint: string;
  logo: string;
  logoClass: string;
}

interface RepairOption {
  id: string;
  label: string;
  icon: keyof typeof ICONS;
}

// --- CONSTANTES ---
const ICONS = {
  pantalla: Smartphone,
  bateria: Battery,
  puerto: Plug,
  camara: Camera,
  altavoz: Speaker,
  mojado: Droplets,
  otros: HelpCircle
};

const REPAIR_OPTIONS: RepairOption[] = [
  { id: 'pantalla', label: 'Pantalla Quebrada', icon: 'pantalla' },
  { id: 'bateria', label: 'Cambio de Batería', icon: 'bateria' },
  { id: 'puerto', label: 'Pin de Carga', icon: 'puerto' },
  { id: 'camara', label: 'Cámaras Dañadas', icon: 'camara' },
  { id: 'altavoz', label: 'Altavoz / Audio', icon: 'altavoz' },
  { id: 'mojado', label: 'Equipo Mojado', icon: 'mojado' },
];

const BRANDS_DATA: Brand[] = [
  { name: "Apple",     color: "ring-zinc-500",   hover: "hover:border-zinc-400 hover:shadow-zinc-500/20",   tint: "group-hover:bg-zinc-900/5 dark:group-hover:bg-white/10", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg", logoClass: "dark:invert" },
  { name: "Samsung",   color: "ring-blue-500",   hover: "hover:border-blue-500 hover:shadow-blue-500/20",   tint: "group-hover:bg-blue-500/10",   logo: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Samsung_wordmark.svg", logoClass: "" },
  { name: "Huawei",    color: "ring-red-500",    hover: "hover:border-red-500 hover:shadow-red-500/20",     tint: "group-hover:bg-red-500/10",    logo: "/marcas/Huawei.jpg", logoClass: "" },
  { name: "Xiaomi",    color: "ring-orange-500", hover: "hover:border-orange-500 hover:shadow-orange-500/20", tint: "group-hover:bg-orange-500/10", logo: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg", logoClass: "" },
  { name: "Tecno",     color: "ring-blue-400",   hover: "hover:border-blue-400 hover:shadow-blue-400/20",   tint: "group-hover:bg-blue-400/10",   logo: "/marcas/Tecno Spark.jpg", logoClass: "" },
  { name: "Infinix",   color: "ring-green-500",  hover: "hover:border-green-500 hover:shadow-green-500/20", tint: "group-hover:bg-green-500/10",  logo: "/marcas/Infinix.jpg", logoClass: "" },
  { name: "ZTE",       color: "ring-blue-600",   hover: "hover:border-blue-600 hover:shadow-blue-600/20",   tint: "group-hover:bg-blue-600/10",   logo: "/marcas/ZTE.png", logoClass: "" },
  { name: "OPPO",      color: "ring-green-600",  hover: "hover:border-green-600 hover:shadow-green-600/20", tint: "group-hover:bg-green-600/10",  logo: "/marcas/OPPO.png", logoClass: "" },
  { name: "Realme",    color: "ring-yellow-500", hover: "hover:border-yellow-500 hover:shadow-yellow-500/20", tint: "group-hover:bg-yellow-500/10", logo: "/marcas/REALME.png", logoClass: "" },
  { name: "TCL",       color: "ring-red-700",    hover: "hover:border-red-700 hover:shadow-red-700/20",   tint: "group-hover:bg-red-700/10",   logo: "/marcas/TCL.png", logoClass: "" },
  { name: "Vivo",      color: "ring-blue-800",   hover: "hover:border-blue-800 hover:shadow-blue-800/20",   tint: "group-hover:bg-blue-800/10",   logo: "/marcas/VIVO.png", logoClass: "" },
  { name: "OnePlus",   color: "ring-red-600",    hover: "hover:border-red-600 hover:shadow-red-600/20",     tint: "group-hover:bg-red-600/10",    logo: "/marcas/ONEPLUS.png", logoClass: "" },
  { name: "Motorola",  color: "ring-zinc-500",   hover: "hover:border-zinc-400 hover:shadow-zinc-500/20",   tint: "group-hover:bg-zinc-900/5 dark:group-hover:bg-white/10",   logo: "/marcas/MOTOROLA.png", logoClass: "" },
  { name: "Sony",      color: "ring-black",      hover: "hover:border-black hover:shadow-black/20",         tint: "group-hover:bg-black/10",      logo: "/marcas/SONY.png", logoClass: "dark:invert" },
  { name: "LG",        color: "ring-red-700",    hover: "hover:border-red-700 hover:shadow-red-700/20",     tint: "group-hover:bg-red-700/10",    logo: "/marcas/LG.png", logoClass: "" },
  { name: "Nokia",     color: "ring-blue-500",   hover: "hover:border-blue-500 hover:shadow-blue-500/20",   tint: "group-hover:bg-blue-500/10",   logo: "/marcas/NOKIA.png", logoClass: "" },
  { name: "HTC",       color: "ring-green-700",  hover: "hover:border-green-700 hover:shadow-green-700/20", tint: "group-hover:bg-green-700/10",  logo: "/marcas/HTC.png", logoClass: "" },
  { name: "ASUS",      color: "ring-zinc-500",   hover: "hover:border-zinc-400 hover:shadow-zinc-500/20",   tint: "group-hover:bg-zinc-900/5 dark:group-hover:bg-white/10",   logo: "/marcas/ASUS.png", logoClass: "" },
];

export default function Marcas() {
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [activeModel, setActiveModel] = useState<Model | null>(null);
  
  // Estados para la cotización
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);
  const [customIssue, setCustomIssue] = useState<string>("");

  // Referencias para Anime.js
  const brandsGridRef = useRef<HTMLDivElement>(null);
  const modelsListRef = useRef<HTMLDivElement>(null);

  // Bloquear scroll del body
  useEffect(() => {
    document.body.style.overflow = activeModel ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [activeModel]);

  // Animación Anime.js para el Grid de Marcas
  useEffect(() => {
    if (!selectedBrand && brandsGridRef.current) {
      anime({
        targets: brandsGridRef.current.children,
        translateY: [30, 0],
        opacity: [0, 1],
        delay: anime.stagger(40, { start: 100 }),
        easing: 'easeOutElastic(1, .8)',
        duration: 800
      });
    }
  }, [selectedBrand]);

  // Animación Anime.js para la lista de Modelos
  useEffect(() => {
    if (selectedBrand && modelsListRef.current) {
      anime({
        targets: '.model-card-animate',
        translateX: [20, 0],
        opacity: [0, 1],
        delay: anime.stagger(30),
        easing: 'easeOutQuad',
        duration: 500
      });
    }
  }, [selectedBrand, search]);

  const currentBrandData = useMemo(() => {
    return BRANDS_DATA.find(b => b.name === selectedBrand);
  }, [selectedBrand]);

  const groupedModels = useMemo(() => {
    if (!selectedBrand || !MODELS[selectedBrand]) return {};
    const term = search.toLowerCase().trim();
    const filtered = MODELS[selectedBrand].filter((m: Model) => 
      m.name.toLowerCase().includes(term)
    );
    return filtered
      .sort((a: Model, b: Model) => b.year - a.year)
      .reduce<Record<number, Model[]>>((acc, m) => {
        acc[m.year] = acc[m.year] || [];
        acc[m.year].push(m);
        return acc;
      }, {});
  }, [selectedBrand, search]);

  const toggleIssue = (id: string) => {
    setSelectedIssues(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleWhatsApp = () => {
    if (!activeModel) return;
    const phone = "5930987980898"; 
    
    // Obtener las etiquetas de los problemas seleccionados
    const issuesList = selectedIssues
      .map(id => REPAIR_OPTIONS.find(opt => opt.id === id)?.label)
      .filter(Boolean) as string[];

    // Construir el texto de los problemas
    let issuesText = "";
    if (issuesList.length > 0) {
      issuesText += issuesList.map(issue => `- ${issue}`).join("\n");
    }
    
    // Añadir el problema personalizado si existe
    if (customIssue.trim() !== "") {
      issuesText += issuesText ? `\n- Detalle adicional: ${customIssue.trim()}` : `- Detalle adicional: ${customIssue.trim()}`;
    }

    // Texto por defecto si no seleccionó ni escribió nada
    if (!issuesText) {
      issuesText = "- Revisión técnica general";
    }

    const message = `👋 Hola! Me gustaría cotizar el arreglo de un:
📱 *${selectedBrand} ${activeModel.name}*

🛠️ *Problemas detectados:*
${issuesText}

¿Me podrían dar un precio estimado? Gracias!`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <main className="min-h-screen bg-zinc-50 py-12 md:py-24 dark:bg-zinc-950 font-sans selection:bg-blue-100 selection:text-blue-900">
      <section className="mx-auto max-w-6xl px-4 md:px-6">
        
        {/* HEADER */}
        <AnimatePresence mode="wait">
            {!selectedBrand && (
                <motion.header 
                    key="main-header"
                    initial={{ opacity: 0, y: -20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -20 }}
                    className="mb-8 md:mb-12 text-center md:text-left"
                >
                    <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-4xl md:text-5xl">
                        Marcas que <span className="text-blue-600">reparamos</span>
                    </h1>
                    <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400 sm:text-lg">
                        Selecciona tu marca para ver los modelos disponibles.
                    </p>
                </motion.header>
            )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {!selectedBrand ? (
            // GRID DE MARCAS
            <motion.div
              key="brands-grid"
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              ref={brandsGridRef}
              className="grid grid-cols-2 gap-4 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
            >
              {BRANDS_DATA.map((brand) => (
                <button
                  key={brand.name}
                  onClick={() => { setSelectedBrand(brand.name); setSearch(""); }}
                  className={`group relative flex aspect-square flex-col items-center justify-center rounded-[2rem] border bg-white p-4 transition-all duration-300 dark:bg-zinc-900/50 ${brand.hover} border-zinc-200 dark:border-zinc-800 hover:-translate-y-1 hover:shadow-xl`}
                >
                  <div className={`absolute inset-0 rounded-[2rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${brand.tint}`} />
                  <img 
                    src={brand.logo} 
                    alt={brand.name} 
                    loading="lazy"
                    className={`h-10 md:h-12 w-auto object-contain transition-transform duration-500 group-hover:scale-110 ${brand.logoClass}`} 
                  />
                  <span className="mt-4 text-[11px] md:text-xs font-black uppercase tracking-widest text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">
                    {brand.name}
                  </span>
                </button>
              ))}
            </motion.div>
          ) : (
            // VISTA DE MODELOS (DETALLE)
            <motion.div
              key="models-list"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="w-full"
              ref={modelsListRef}
            >
              {/* BARRA SUPERIOR STICKY */}
              <div className="sticky top-4 z-30 mb-8 flex flex-col gap-4 rounded-[2rem] bg-white/80 p-4 shadow-xl shadow-zinc-200/50 backdrop-blur-2xl dark:bg-zinc-900/80 dark:shadow-black/50 md:flex-row md:items-center md:justify-between md:p-5 border border-zinc-100 dark:border-zinc-800/50 transition-all">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setSelectedBrand(null)}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-all hover:bg-blue-600 hover:text-white hover:shadow-lg hover:shadow-blue-500/30 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-blue-600"
                    aria-label="Volver a marcas"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                  
                  {currentBrandData && (
                    <div className="hidden xs:flex h-12 w-12 items-center justify-center shrink-0">
                      <img 
                        src={currentBrandData.logo} 
                        alt={selectedBrand} 
                        className={`max-h-full max-w-full object-contain ${currentBrandData.logoClass}`} 
                      />
                    </div>
                  )}

                  <div>
                    <h2 className="text-2xl font-black text-zinc-900 dark:text-white">
                        {selectedBrand}
                    </h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 hidden sm:block">Encuentra tu modelo exacto</p>
                  </div>
                </div>

                <div className="relative w-full md:w-96">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                  <input 
                    type="text" 
                    placeholder={`Buscar en ${selectedBrand}...`} 
                    value={search} 
                    onChange={(e) => setSearch(e.target.value)}
                    autoFocus
                    className="w-full rounded-2xl border-2 border-transparent bg-zinc-100 py-3.5 pl-12 pr-10 text-sm focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 dark:bg-zinc-800 dark:text-white dark:focus:bg-zinc-900 transition-all font-medium"
                  />
                  {search && (
                    <button 
                        onClick={() => setSearch("")}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
                    >
                        <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* LISTA AGRUPADA POR AÑOS */}
              <div className="space-y-10 px-1">
                {Object.keys(groupedModels).sort((a, b) => Number(b) - Number(a)).map((year) => (
                  <div key={year} className="mb-8">
                    <div className="mb-5 flex items-center gap-4">
                      <span className="rounded-xl bg-blue-100/50 px-4 py-1.5 text-sm font-black text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                        {year}
                      </span>
                      <div className="h-px flex-1 bg-gradient-to-r from-zinc-200 to-transparent dark:from-zinc-800" />
                    </div>
                    
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {groupedModels[Number(year)].map((model) => (
                        <button
                          key={model.name}
                          onClick={() => { 
                            setActiveModel(model); 
                            setSelectedIssues([]); 
                            setCustomIssue(""); // Limpiar text box al abrir nuevo
                          }}
                          className="model-card-animate group flex items-center gap-4 rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-blue-700 dark:hover:bg-zinc-900 text-left"
                        >
                          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[1rem] bg-zinc-50 p-1.5 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 transition-transform group-hover:scale-105">
                             <img src={model.image} alt={model.name} className="h-full w-full object-contain mix-blend-multiply dark:mix-blend-normal" loading="lazy" />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                             <span className="block text-base font-bold text-zinc-800 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate transition-colors">
                               {model.name}
                             </span>
                             <span className="mt-0.5 flex items-center gap-1 text-xs font-medium text-zinc-400 group-hover:text-blue-500/80 transition-colors">
                               Cotizar reparación <ChevronRight className="h-3 w-3" />
                             </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                
                {Object.keys(groupedModels).length === 0 && (
                   <div className="py-24 text-center">
                      <Search className="mx-auto h-12 w-12 text-zinc-300 mb-4 animate-pulse" />
                      <p className="text-zinc-600 dark:text-zinc-300 font-bold text-lg">No encontramos "{search}"</p>
                      <p className="text-zinc-400 mt-1">Intenta buscar otro modelo de {selectedBrand}</p>
                   </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- MODAL (POPUP) --- */}
        <AnimatePresence>
          {activeModel && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
              {/* Backdrop */}
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
                onClick={() => setActiveModel(null)} 
                className="absolute inset-0 bg-zinc-900/60 backdrop-blur-md cursor-pointer" 
              />
              
              {/* Modal Content */}
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 30 }} 
                animate={{ scale: 1, opacity: 1, y: 0 }} 
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative flex flex-col md:flex-row w-full max-w-4xl overflow-hidden rounded-[2.5rem] bg-white shadow-2xl dark:bg-zinc-950 max-h-[90vh] md:max-h-[650px] z-50 border border-zinc-100 dark:border-zinc-800"
              >
                <button 
                  onClick={() => setActiveModel(null)} 
                  className="absolute right-5 top-5 z-20 rounded-full bg-zinc-100/80 p-2.5 text-zinc-500 hover:bg-red-100 hover:text-red-600 dark:bg-zinc-800/80 dark:text-zinc-400 dark:hover:bg-red-900/50 dark:hover:text-red-400 backdrop-blur-md transition-all hover:rotate-90"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Lado Izquierdo: Imagen (Desktop) */}
                <div className="relative hidden md:flex w-full md:w-2/5 flex-col items-center justify-center bg-zinc-50 p-8 dark:bg-zinc-900/50 overflow-hidden border-r border-zinc-100 dark:border-zinc-800">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent dark:from-blue-900/20" />
                  <div className="relative z-10 text-center w-full">
                    <motion.img 
                        initial={{ y: 20, scale: 0.9, opacity: 0 }} 
                        animate={{ y: 0, scale: 1, opacity: 1 }} 
                        transition={{ delay: 0.1, type: "spring" }}
                        src={activeModel.image} alt={activeModel.name} 
                        className="h-64 w-auto object-contain drop-shadow-2xl mx-auto" 
                    />
                    
                    <div className="mt-8">
                        <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-black uppercase tracking-widest text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 mb-3">
                            {selectedBrand}
                        </span>
                        <h3 className="text-3xl font-black text-zinc-900 dark:text-white leading-tight">
                            {activeModel.name}
                        </h3>
                    </div>
                  </div>
                </div>

                {/* Header Mobile */}
                <div className="md:hidden flex items-center gap-4 p-5 pb-4 border-b border-zinc-100 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md">
                    <div className="h-16 w-16 bg-zinc-50 rounded-2xl p-2 flex items-center justify-center border border-zinc-200/50 dark:bg-zinc-800 dark:border-zinc-700">
                         <img src={activeModel.image} alt={activeModel.name} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div>
                        <span className="block text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-1">
                            {selectedBrand}
                        </span>
                        <h3 className="text-xl font-black text-zinc-900 dark:text-white leading-tight pr-10">{activeModel.name}</h3>
                    </div>
                </div>

                {/* Lado Derecho: Opciones + Textbox */}
                <div className="flex flex-1 flex-col bg-white dark:bg-zinc-950 overflow-hidden">
                  <div className="flex-1 overflow-y-auto p-5 md:p-8 custom-scrollbar">
                    <h4 className="text-sm font-black uppercase tracking-widest text-zinc-800 dark:text-zinc-200 mb-5 flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-blue-500" /> Selecciona las fallas:
                    </h4>
                    
                    {/* Grid de opciones */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      {REPAIR_OPTIONS.map((opt) => {
                        const Icon = ICONS[opt.icon];
                        const isSelected = selectedIssues.includes(opt.id);
                        return (
                          <button
                            key={opt.id}
                            onClick={() => toggleIssue(opt.id)}
                            className={`group flex items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-200 ${
                              isSelected 
                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-500 ring-1 ring-blue-500 shadow-md shadow-blue-500/10' 
                                : 'border-zinc-200 hover:border-blue-300 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900'
                            }`}
                          >
                            <div className={`p-2 rounded-xl transition-colors ${isSelected ? 'bg-blue-500 dark:bg-blue-600' : 'bg-zinc-100 dark:bg-zinc-800 group-hover:bg-white dark:group-hover:bg-zinc-700'}`}>
                                <Icon className={`h-4 w-4 ${isSelected ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300'}`} />
                            </div>
                            <span className={`flex-1 text-sm font-bold ${isSelected ? 'text-blue-900 dark:text-blue-100' : 'text-zinc-600 dark:text-zinc-400'}`}>
                                {opt.label}
                            </span>
                            <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? 'border-blue-500 bg-blue-500' : 'border-zinc-300 dark:border-zinc-700'}`}>
                                {isSelected && <Check className="h-3 w-3 text-white" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* CAJA DE TEXTO PERSONALIZADA */}
                    <div className="pt-5 border-t border-zinc-100 dark:border-zinc-800/50">
                      <label htmlFor="custom-issue" className="text-sm font-bold text-zinc-800 dark:text-zinc-200 mb-3 flex items-center gap-2">
                        <PenLine className="w-4 h-4 text-zinc-400" /> ¿Otro problema no listado?
                      </label>
                      <textarea
                        id="custom-issue"
                        value={customIssue}
                        onChange={(e) => setCustomIssue(e.target.value)}
                        placeholder="Ej: La pantalla parpadea, el táctil a veces no responde, no enciende..."
                        className="w-full rounded-2xl border-2 border-zinc-200 bg-zinc-50/50 p-4 text-sm focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-white dark:focus:bg-zinc-900 transition-all resize-none h-24 placeholder:text-zinc-400"
                      />
                    </div>

                  </div>

                  {/* Footer Modal */}
                  <div className="border-t border-zinc-100 bg-white p-5 md:px-8 md:py-6 dark:border-zinc-800 dark:bg-zinc-950">
                    <button
                      onClick={handleWhatsApp}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-4 font-black tracking-wide text-white shadow-xl shadow-green-600/20 transition-all active:scale-[0.98] hover:bg-[#20bd5a] hover:shadow-green-500/30 hover:-translate-y-0.5"
                    >
                      <MessageCircle className="h-5 w-5 fill-white" />
                      COTIZAR POR WHATSAPP
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}