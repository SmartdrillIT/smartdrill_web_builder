'use client';

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Smartphone, Battery, Plug, Camera, Speaker, 
  Droplets, HelpCircle, MessageCircle, ChevronRight 
} from "lucide-react";
import dictionary from "@/lib/dictionary.json";

export default function RepairModal({ activeModel, onClose, lang = "es" }: any) {
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);
  const [customIssue, setCustomIssue] = useState("");
  
  const content = (dictionary as any)[lang].repairModal;

  const REPAIR_OPTIONS = [
    { id: 'pantalla', label: content.options.pantalla, icon: Smartphone },
    { id: 'bateria', label: content.options.bateria, icon: Battery },
    { id: 'puerto', label: content.options.puerto, icon: Plug },
    { id: 'camara', label: content.options.camara, icon: Camera },
    { id: 'altavoz', label: content.options.altavoz, icon: Speaker },
    { id: 'mojado', label: content.options.mojado, icon: Droplets },
    { id: 'otros', label: content.options.otros, icon: HelpCircle },
  ];

  useEffect(() => {
    document.body.style.overflow = activeModel ? 'hidden' : 'unset';
  }, [activeModel]);

  const toggleIssue = (id: string) => {
    setSelectedIssues(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleWhatsApp = () => {
    const phone = "5930987980898"; 
    const issuesList = selectedIssues
      .map(id => REPAIR_OPTIONS.find(opt => opt.id === id)?.label)
      .filter(Boolean);

    let issuesText = issuesList.length > 0 ? issuesList.map(issue => `- ${issue}`).join("\n") : "";
    if (customIssue.trim()) issuesText += `\n- Detalle: ${customIssue.trim()}`;
    if (!issuesText) issuesText = "- Revisión técnica general";

    const message = content.whatsappMessage
      .replace('{model}', `${activeModel.brand} ${activeModel.name}`)
      .replace('{issues}', issuesText);

    // 1. Abrir WhatsApp
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');

    // 2. Despachar evento para la Isla Dinámica del Navbar
    const event = new CustomEvent('whatsappQuoteSent', {
      detail: {
        title: "¡Enviado correctamente!",
        message: "Te responderemos lo más pronto posible. Gracias por comunicarte con SmartDrill."
      }
    });
    window.dispatchEvent(event);

    // 3. Cerrar el modal
    onClose();
  };

  return (
    <AnimatePresence>
      {activeModel && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-zinc-900/80 backdrop-blur-md" />
          <motion.div initial={{ scale: 0.9, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }} className="relative flex flex-col md:flex-row w-full max-w-4xl overflow-hidden rounded-[2.5rem] bg-white dark:bg-zinc-950 max-h-[90vh] md:max-h-[650px] z-[110] border border-zinc-100 dark:border-zinc-800">
            <button onClick={onClose} className="absolute right-5 top-5 z-20 rounded-full bg-zinc-100/80 p-2.5 hover:text-red-600 dark:bg-zinc-800/80 backdrop-blur-md transition-all">
              <X className="h-5 w-5" />
            </button>
            <div className="relative hidden md:flex w-2/5 flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-900/50 p-8 border-r border-zinc-100 dark:border-zinc-800">
              <img src={activeModel.image} alt={activeModel.name} className="h-64 w-auto object-contain drop-shadow-2xl" />
              <div className="mt-8 text-center">
                <h3 className="text-2xl font-black uppercase tracking-tight">{activeModel.name}</h3>
                <p className="text-blue-600 font-bold text-xs uppercase">{activeModel.brand}</p>
              </div>
            </div>
            <div className="flex-1 p-6 md:p-10 overflow-y-auto custom-scrollbar">
              <h4 className="text-xl font-black mb-6 uppercase">{content.title}</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {REPAIR_OPTIONS.map((opt) => (
                  <button key={opt.id} onClick={() => toggleIssue(opt.id)} className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${selectedIssues.includes(opt.id) ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-900/20' : 'border-zinc-100 dark:border-zinc-800 bg-white dark:bg-zinc-900/50'}`}>
                    <div className={`p-2 rounded-xl ${selectedIssues.includes(opt.id) ? 'bg-blue-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'}`}>
                      <opt.icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-bold">{opt.label}</span>
                  </button>
                ))}
              </div>
              <textarea placeholder={content.placeholder} value={customIssue} onChange={(e) => setCustomIssue(e.target.value)} className="w-full min-h-[100px] rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border-2 border-zinc-100 dark:border-zinc-800 p-4 text-sm mb-8 outline-none focus:border-blue-500" />
              <button onClick={handleWhatsApp} className="w-full flex items-center justify-center gap-3 bg-zinc-900 dark:bg-white text-white dark:text-black py-5 rounded-[1.5rem] font-black uppercase tracking-widest transition-all active:scale-95">
                <MessageCircle className="h-5 w-5" /> {content.cta} <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}