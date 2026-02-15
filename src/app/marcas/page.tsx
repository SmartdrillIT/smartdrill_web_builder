'use client';

import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, ChevronRight, X, Check, MessageCircle, 
  Smartphone, Battery, Plug, Camera, Speaker, 
  Droplets, HelpCircle, ArrowLeft 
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

// --- CONSTANTES (Fuera del componente para evitar re-creación) ---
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
  { id: 'otros', label: 'Otro / Revisión', icon: 'otros' },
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
  { name: "TCL",       color: "ring-red-700",   hover: "hover:border-red-700 hover:shadow-red-700/20",   tint: "group-hover:bg-red-700/10",   logo: "/marcas/TCL.png", logoClass: "" },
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
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);

  // Bloquear scroll cuando el modal está abierto
  useEffect(() => {
    if (activeModel) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [activeModel]);

  // Datos de la marca actual seleccionada
  const currentBrandData = useMemo(() => {
    return BRANDS_DATA.find(b => b.name === selectedBrand);
  }, [selectedBrand]);

  // Lógica de filtrado y agrupación
  const groupedModels = useMemo(() => {
    if (!selectedBrand || !MODELS[selectedBrand]) return {};

    const term = search.toLowerCase().trim();
    const filtered = MODELS[selectedBrand].filter((m: Model) => 
      m.name.toLowerCase().includes(term)
    );

    // Ordenar y agrupar por año (más reciente primero)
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
    
    const issuesList = selectedIssues
      .map(id => REPAIR_OPTIONS.find(opt => opt.id === id)?.label)
      .filter(Boolean); // Filtrar posibles undefined

    const issuesText = issuesList.length > 0 
      ? issuesList.join(", ") 
      : "Revisión técnica general";
    
    const message = `👋 Hola! Me gustaría cotizar el arreglo de un:
📱 *${selectedBrand} ${activeModel.name}*

🛠️ *Problemas detectados:*
${selectedIssues.length > 0 ? selectedIssues.map(id => `- ${REPAIR_OPTIONS.find(o => o.id === id)?.label}`).join("\n") : "- Revisión general"}

¿Me podrían dar un precio estimado? Gracias!`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  // Variantes de animación
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <main className="min-h-screen bg-zinc-50 py-12 md:py-24 dark:bg-zinc-950 font-sans selection:bg-blue-100 selection:text-blue-900">
      <section className="mx-auto max-w-6xl px-4 md:px-6">
        
        {/* HEADER PRINCIPAL */}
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
              variants={containerVariants}
              initial="hidden" animate="show" exit={{ opacity: 0, scale: 0.95 }}
              className="grid grid-cols-2 gap-3 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
            >
              {BRANDS_DATA.map((brand) => (
                <motion.button
                  key={brand.name}
                  variants={itemVariants}
                  onClick={() => { setSelectedBrand(brand.name); setSearch(""); }}
                  className={`group relative flex aspect-square flex-col items-center justify-center rounded-2xl md:rounded-3xl border bg-white p-4 transition-all duration-300 dark:bg-zinc-900/50 ${brand.hover} border-zinc-200 dark:border-zinc-800 hover:scale-[1.02] hover:shadow-lg`}
                >
                  <div className={`absolute inset-0 rounded-2xl md:rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${brand.tint}`} />
                  <img 
                    src={brand.logo} 
                    alt={brand.name} 
                    loading="lazy"
                    className={`h-8 md:h-12 w-auto object-contain transition-transform duration-500 group-hover:scale-110 ${brand.logoClass}`} 
                  />
                  <span className="mt-3 text-[10px] md:text-xs font-black uppercase tracking-widest text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white">
                    {brand.name}
                  </span>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            // VISTA DE MODELOS (DETALLE)
            <motion.div
              key="models-list"
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="w-full"
            >
              {/* BARRA SUPERIOR STICKY */}
              <div className="sticky top-4 z-30 mb-6 flex flex-col gap-4 rounded-3xl bg-white/90 p-4 shadow-xl shadow-zinc-200/50 backdrop-blur-xl dark:bg-zinc-900/90 dark:shadow-black/50 md:flex-row md:items-center md:justify-between md:p-6 transition-all">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setSelectedBrand(null)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-colors hover:bg-blue-100 hover:text-blue-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-blue-900/30 dark:hover:text-blue-400"
                    aria-label="Volver a marcas"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                  
                  {currentBrandData && (
                    <div className="hidden xs:flex h-10 w-10 items-center justify-center shrink-0">
                      <img 
                        src={currentBrandData.logo} 
                        alt={selectedBrand} 
                        className={`max-h-full max-w-full object-contain ${currentBrandData.logoClass}`} 
                      />
                    </div>
                  )}

                  <div>
                    <h2 className="text-xl font-black text-zinc-900 dark:text-white md:text-2xl">
                        {selectedBrand}
                    </h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 hidden sm:block">Selecciona tu modelo</p>
                  </div>
                </div>

                <div className="relative w-full md:w-80">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                  <input 
                    type="text" 
                    placeholder={`Buscar modelo ${selectedBrand}...`} 
                    value={search} 
                    onChange={(e) => setSearch(e.target.value)}
                    autoFocus
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-3 pl-10 pr-10 text-sm focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white transition-all"
                  />
                  {search && (
                    <button 
                        onClick={() => setSearch("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                    >
                        <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* LISTA AGRUPADA POR AÑOS */}
              <div className="space-y-8 px-1">
                {Object.keys(groupedModels).sort((a, b) => Number(b) - Number(a)).map((year) => (
                  <motion.div 
                    key={year} 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-8"
                  >
                    <div className="mb-4 flex items-center gap-4">
                      <span className="rounded-lg bg-zinc-200/50 px-3 py-1 text-xs font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                        {year}
                      </span>
                      <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                    </div>
                    
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {groupedModels[Number(year)].map((model) => (
                        <button
                          key={model.name}
                          onClick={() => { setActiveModel(model); setSelectedIssues([]); }}
                          className="group flex items-center gap-4 rounded-2xl border border-zinc-100 bg-white p-3 shadow-sm transition-all hover:border-blue-200 hover:shadow-md hover:shadow-blue-500/5 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-blue-700 dark:hover:bg-zinc-900 text-left"
                        >
                          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-zinc-50 p-1 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
                             <img src={model.image} alt={model.name} className="h-full w-full object-contain mix-blend-multiply dark:mix-blend-normal" loading="lazy" />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                             <span className="block text-sm font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate">
                               {model.name}
                             </span>
                             <span className="text-xs text-zinc-400 group-hover:text-blue-400/70">Cotizar reparación</span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-zinc-300 group-hover:translate-x-1 group-hover:text-blue-400 transition-all" />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                ))}
                
                {Object.keys(groupedModels).length === 0 && (
                   <div className="py-20 text-center animate-in fade-in">
                      <Search className="mx-auto h-12 w-12 text-zinc-300 mb-3" />
                      <p className="text-zinc-500 font-medium">No encontramos "{search}"</p>
                      <p className="text-zinc-400 text-sm">Intenta buscar otro modelo de {selectedBrand}</p>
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
                className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm cursor-pointer" 
              />
              
              {/* Modal Content */}
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }} 
                animate={{ scale: 1, opacity: 1, y: 0 }} 
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
                className="relative flex flex-col md:flex-row w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-2xl dark:bg-zinc-900 max-h-[85vh] md:max-h-[600px] z-50"
              >
                <button 
                  onClick={() => setActiveModel(null)} 
                  className="absolute right-4 top-4 z-20 rounded-full bg-white/80 p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:bg-black/50 dark:text-zinc-400 dark:hover:bg-black/80 backdrop-blur-sm transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Left Side: Image (Desktop) */}
                <div className="relative hidden md:flex w-full md:w-2/5 flex-col items-center justify-center bg-zinc-50 p-8 dark:bg-zinc-900 overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-100/50 via-zinc-50 to-zinc-50 dark:from-blue-900/20 dark:via-zinc-900 dark:to-zinc-900" />
                  <div className="relative z-10 text-center w-full">
                    <motion.img 
                        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
                        src={activeModel.image} alt={activeModel.name} 
                        className="h-56 w-auto object-contain drop-shadow-2xl mx-auto" 
                    />
                    
                    <div className="mt-6">
                        <span className="block text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-1">
                            {selectedBrand}
                        </span>
                        <h3 className="text-2xl font-black text-zinc-900 dark:text-white leading-tight">
                            {activeModel.name}
                        </h3>
                    </div>
                  </div>
                </div>

                {/* Header Mobile */}
                <div className="md:hidden flex items-center gap-4 p-6 pb-2 border-b border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                    <div className="h-16 w-16 bg-zinc-50 rounded-xl p-2 flex items-center justify-center border border-zinc-100 dark:bg-zinc-800 dark:border-zinc-700">
                         <img src={activeModel.image} alt={activeModel.name} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div>
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-0.5">
                            {selectedBrand}
                        </span>
                        <h3 className="text-xl font-black text-zinc-900 dark:text-white leading-tight pr-8">{activeModel.name}</h3>
                    </div>
                </div>

                {/* Right Side: Options */}
                <div className="flex flex-1 flex-col bg-white dark:bg-zinc-950 overflow-hidden">
                  <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-4 flex items-center gap-2">
                        <HelpCircle className="w-4 h-4" /> ¿Qué falla tiene?
                    </h4>
                    <div className="grid grid-cols-1 gap-3">
                      {REPAIR_OPTIONS.map((opt) => {
                        const Icon = ICONS[opt.icon];
                        const isSelected = selectedIssues.includes(opt.id);
                        return (
                          <button
                            key={opt.id}
                            onClick={() => toggleIssue(opt.id)}
                            className={`group flex items-center gap-4 rounded-xl border p-3 md:p-4 text-left transition-all ${
                              isSelected 
                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-500 ring-1 ring-blue-500' 
                                : 'border-zinc-100 hover:border-blue-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900'
                            }`}
                          >
                            <div className={`p-2 rounded-lg transition-colors ${isSelected ? 'bg-blue-200/50 dark:bg-blue-800/50' : 'bg-zinc-100 dark:bg-zinc-800 group-hover:bg-white dark:group-hover:bg-zinc-700'}`}>
                                <Icon className={`h-5 w-5 ${isSelected ? 'text-blue-700 dark:text-blue-300' : 'text-zinc-400 group-hover:text-zinc-600'}`} />
                            </div>
                            <span className={`flex-1 text-sm font-bold ${isSelected ? 'text-blue-900 dark:text-white' : 'text-zinc-600 dark:text-zinc-400'}`}>
                                {opt.label}
                            </span>
                            <div className={`h-5 w-5 rounded-full border flex items-center justify-center transition-colors ${isSelected ? 'border-blue-500 bg-blue-500' : 'border-zinc-300 dark:border-zinc-700'}`}>
                                {isSelected && <Check className="h-3 w-3 text-white" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Footer Modal */}
                  <div className="border-t border-zinc-100 bg-zinc-50/50 p-4 md:p-6 dark:border-zinc-800 dark:bg-zinc-900/50 backdrop-blur-sm">
                    <button
                      onClick={handleWhatsApp}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 font-bold text-white shadow-lg shadow-green-600/20 transition-transform active:scale-95 hover:bg-[#20bd5a] hover:shadow-green-500/30"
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