"use client";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <motion.a 
      href="https://wa.me/+5930987980898" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="fixed bottom-6 right-6 z-[90] group"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="absolute inset-0 rounded-full bg-purple-600 animate-ping opacity-20" />
      <div className="relative bg-zinc-900 dark:bg-zinc-800 text-white p-3 pr-5 rounded-full shadow-2xl hover:bg-purple-700 transition-colors border border-zinc-700 dark:border-zinc-600 flex items-center gap-3">
          <div className="bg-purple-500 p-2 rounded-full text-white shadow-lg shadow-purple-500/30">
              <MessageCircle className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
              <span className="font-tech text-[10px] text-zinc-400 uppercase leading-none mb-0.5">Servicio Tecnico</span>
              <span className="font-cyber font-bold text-xs uppercase tracking-wide">Contactanos</span>
          </div>
      </div>
    </motion.a>
  );
}