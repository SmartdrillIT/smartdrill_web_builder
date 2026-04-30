"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";

// --- SVG ANIMADO DE LA RANA ---
const AnimatedFrog = ({ state }: { state: "idle" | "typing" | "thinking" | "happy" }) => {
  const armVariants = {
    idle: { y: 0, rotate: 0 },// Brazo izquierdo normal
    typing: { y: [0, -4, 0], rotate: [0, -5, 0], transition: { repeat: Infinity, duration: 0.15, ease: "easeInOut" } },// Brazo izquierdo al escribir
    thinking: { y: -5, rotate: -10 },// Brazo izquierdo al pensar
    happy: { y: -10, rotate: -20 }// Brazo izquierdo feliz
  };
  // Brazo derecho
  const rightArmVariants = {
    idle: { y: 0, rotate: 0 },// Brazo derecho normal
    typing: { y: [0, -5, 0], rotate: [0, 5, 0], transition: { repeat: Infinity, duration: 0.18, ease: "easeInOut", delay: 0.05 } },// Brazo derecho al escribir
    thinking: { y: 0, rotate: 0 },// Brazo derecho al pensar
    happy: { y: -15, rotate: 20 }// Brazo derecho feliz
  };
  // Ojos
  const eyeVariants = {
    idle: { scaleY: [1, 1, 0.1, 1, 1], transition: { repeat: Infinity, duration: 4, times: [0, 0.45, 0.5, 0.55, 1] } },// Ojos normal
    typing: { scaleY: 1 },// Ojos al escribir
    thinking: { x: -3, y: -5, scaleY: 1 },// Ojos al pensar
    happy: { scaleY: [1, 0.2, 1], transition: { repeat: Infinity, duration: 2 } }// Ojos feliz
  };
  // Boca
  const mouthVariants = {
    idle: { d: "M 110 70 Q 130 75 150 70" },// Boca normal
    typing: { d: "M 110 70 Q 130 72 150 70" },// Boca al escribir
    thinking: { d: "M 115 70 Q 125 65 135 70" },// Boca al pensar
    happy: { d: "M 110 65 Q 130 85 150 65" }// Boca feliz
  };
  // Rubor (Chapitas)
  const blushVariants = {
    idle: { opacity: 0 },// Rubor normal
    typing: { opacity: 0 },// Rubor al escribir
    thinking: { opacity: 0 },// Rubor al pensar
    happy: { opacity: 0.5 }// Rubor feliz
  };

  return (
    <div className="w-full h-full flex items-end justify-center drop-shadow-xl relative">
      <svg viewBox="0 0 200 150" className="w-full h-full" overflow="visible">
        {/* Silla */}
        <path d="M 160 50 Q 190 50 185 120 L 160 120 Z" fill="#4a4a4a" stroke="#2d2d2d" strokeWidth="4" strokeLinejoin="round" />
        
        {/* Cuerpo (Traje Azul) */}
        <path d="M 90 120 Q 80 80 120 75 Q 170 80 165 120 Z" fill="#3b5998" stroke="#1e2d4d" strokeWidth="4" />
        
        {/* Camisa Blanca y Corbata */}
        <path d="M 115 75 L 125 95 L 135 75 Z" fill="#ffffff" stroke="#1e2d4d" strokeWidth="2" />
        <path d="M 120 85 L 125 115 L 130 85 Z" fill="#b33939" stroke="#1e2d4d" strokeWidth="2" strokeLinejoin="round" />
        <path d="M 122 80 L 128 80 L 125 85 Z" fill="#802020" />

        {/* Cabeza (Rana) */}
        <rect x="85" y="25" width="80" height="60" rx="30" fill="#718244" stroke="#2d331b" strokeWidth="4" />
        
        {/* Ojos */}
        <motion.ellipse cx="115" cy="45" rx="6" ry="8" fill="#1a1a1a" variants={eyeVariants} animate={state} />
        <motion.ellipse cx="145" cy="45" rx="6" ry="8" fill="#1a1a1a" variants={eyeVariants} animate={state} />

        {/* Rubor (Chapitas) */}
        <motion.ellipse cx="100" cy="60" rx="8" ry="4" fill="#ff7675" variants={blushVariants} animate={state} />
        <motion.ellipse cx="160" cy="60" rx="8" ry="4" fill="#ff7675" variants={blushVariants} animate={state} />

        {/* Boca */}
        <motion.path 
          variants={mouthVariants} 
          animate={state} 
          fill="none" 
          stroke="#2d331b" 
          strokeWidth="4" 
          strokeLinecap="round" 
        />

        {/* Taza de Café */}
        <path d="M 175 110 L 172 125 L 188 125 L 185 110 Z" fill="#e0e0e0" stroke="#2d2d2d" strokeWidth="2" strokeLinejoin="round" />
        <path d="M 185 113 Q 192 113 192 118 Q 192 122 187 122" fill="none" stroke="#2d2d2d" strokeWidth="2" strokeLinecap="round" />
        <path d="M 175 112 Q 180 115 185 112" fill="#6d4c41" />

        {/* Humo del café */}
        <motion.path 
          d="M 178 105 Q 182 100 178 95" 
          fill="none" 
          stroke="#ffffff" 
          strokeWidth="1.5"
          strokeLinecap="round"
          animate={{ y: [0, -5, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />

        {/* Laptop - Parte trasera (Pantalla) */}
        <path d="M 10 50 L 75 50 L 75 120 L 10 120 Z" fill="#a0a0a0" stroke="#4a4a4a" strokeWidth="4" strokeLinejoin="round" />
        <path d="M 15 55 L 70 55 L 70 115 L 15 115 Z" fill="#808080" />
        <path d="M 35 80 Q 42 70 50 80 Q 50 90 42 90 Q 35 90 35 80 Z" fill="#4a4a4a" />
        <path d="M 38 85 L 45 78" stroke="#808080" strokeWidth="2" strokeLinecap="round" />

        {/* Laptop - Base */}
        <path d="M 5 120 L 95 120 L 90 128 L 10 128 Z" fill="#707070" stroke="#4a4a4a" strokeWidth="4" strokeLinejoin="round" />

        {/* Brazo Izquierdo */}
        <motion.g variants={armVariants as any} animate={state} style={{ transformOrigin: "100px 90px" }}>
          <path d="M 85 95 Q 65 95 60 115 L 75 118 Q 80 105 95 105 Z" fill="#3b5998" stroke="#1e2d4d" strokeWidth="4" strokeLinejoin="round" />
          <path d="M 55 113 Q 50 120 62 122 Q 68 118 63 113 Z" fill="#718244" stroke="#2d331b" strokeWidth="3" />
        </motion.g>

        {/* Brazo Derecho */}
        <motion.g variants={rightArmVariants as any} animate={state} style={{ transformOrigin: "140px 90px" }}>
          <path d="M 145 95 Q 125 110 90 115 L 90 122 Q 130 120 155 105 Z" fill="#3b5998" stroke="#1e2d4d" strokeWidth="4" strokeLinejoin="round" />
          <path d="M 85 112 Q 80 120 92 124 Q 98 118 93 112 Z" fill="#718244" stroke="#2d331b" strokeWidth="3" />
        </motion.g>
      </svg>
    </div>
  );
};


// --- COMPONENTE PRINCIPAL DEL BOT ---
export default function FrogBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [botState, setBotState] = useState<"idle" | "typing" | "thinking" | "happy">("idle");
  const [messages, setMessages] = useState([
    { sender: "bot", text: "¡Hola! Soy el técnico. ¿En qué dispositivo o reparación te ayudo el dia de hoy?" }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  //esto es la base de conocimiento del bot
  //aqui se definen las respuestas que el bot puede dar a los usuarios
  const knowledgeBase: Record<string, string> = {
    "samsung": "Reparamos toda la línea Galaxy. Cambios de display desde $25 y pines de carga desde $10.",
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = input.toLowerCase();
    setMessages(prev => [...prev, { sender: "user", text: input }]);
    setInput("");
    setBotState("thinking");

    setTimeout(() => {
      setBotState("typing");
      //simula una respuesta del bot comentario alatorio de 1800ms
      setTimeout(() => {
        let botReply = "Mmm... no estoy seguro de ese precio. ¡Mejor escríbenos al WhatsApp y te daremos una cotización exacta!";
        
        for (const [key, reply] of Object.entries(knowledgeBase)) {
          if (userMsg.includes(key)) {
            botReply = reply;
            break;
          }
        }
        
        setMessages(prev => [...prev, { sender: "bot", text: botReply }]);
        setBotState("happy");
        
        setTimeout(() => setBotState("idle"), 2500);
      }, 1800); 
    }, 1200); 
  };

  return (
    <div className="fixed bottom-28 right-6 z-[95] flex flex-col items-end font-sans">
      
      {/* VENTANA DEL CHAT */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9, originY: 1, originX: 1 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-80 sm:w-96 bg-[#f7eedc] dark:bg-zinc-900 border-4 border-[#2d2d2d] rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col"
          >
            <div className="bg-[#f0e3c8] dark:bg-zinc-800 h-36 relative border-b-4 border-[#2d2d2d] overflow-hidden">
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="absolute top-2 right-2 z-20 bg-red-500 text-white p-1 rounded-md border-2 border-[#2d2d2d] hover:bg-red-600 transition-colors"
                >
                  <X size={16} strokeWidth={3} />
                </button>
                <div className="absolute inset-0 pt-4">
                  <AnimatedFrog state={botState} />
                </div>
            </div>
            
            <div className="h-60 p-4 overflow-y-auto flex flex-col gap-3 text-sm bg-white dark:bg-zinc-900">
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: msg.sender === "user" ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`max-w-[85%] p-3 rounded-2xl border-2 border-[#2d2d2d] font-medium shadow-[2px_2px_0px_rgba(45,45,45,1)] ${
                    msg.sender === "user" 
                    ? "bg-[#6c8cd5] text-white self-end rounded-br-none" 
                    : "bg-[#e5e7eb] dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 self-start rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </motion.div>
              ))}
              {botState === "typing" && (
                <div className="bg-[#e5e7eb] dark:bg-zinc-700 border-2 border-[#2d2d2d] text-zinc-600 dark:text-zinc-300 self-start p-3 rounded-2xl rounded-bl-none shadow-[2px_2px_0px_rgba(45,45,45,1)] flex gap-1 items-center">
                  <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce delay-75"></span>
                  <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce delay-150"></span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3 bg-[#f0e3c8] dark:bg-zinc-800 border-t-4 border-[#2d2d2d] flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Escribe tu consulta..."
                className="flex-1 bg-white dark:bg-zinc-900 border-2 border-[#2d2d2d] rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#6c8cd5] shadow-[inset_2px_2px_0px_rgba(0,0,0,0.1)] font-medium text-zinc-800 dark:text-white"
                disabled={botState === "typing" || botState === "thinking"}
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || botState === "typing" || botState === "thinking"}
                className="bg-[#718244] text-white p-2 rounded-xl border-2 border-[#2d2d2d] shadow-[2px_2px_0px_rgba(45,45,45,1)] hover:translate-y-[2px] hover:shadow-none disabled:opacity-50 disabled:hover:translate-y-0 transition-all"
              >
                <Send size={20} strokeWidth={2.5} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BOTÓN FLOTANTE */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="relative group flex items-end gap-3"
          >
            <span className="bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white px-3 py-2 rounded-xl rounded-br-none text-sm font-bold border-2 border-[#2d2d2d] shadow-[4px_4px_0px_rgba(0,0,0,0.2)] absolute right-16 bottom-8 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
              Hola!, tienes alguna duda?
            </span>
            
            <div className="w-16 h-16 bg-[#f0e3c8] rounded-full border-4 border-[#2d2d2d] shadow-[4px_4px_0px_rgba(0,0,0,0.2)] overflow-hidden flex items-center justify-center pt-4">
               <svg viewBox="0 0 100 100" className="w-14 h-14">
                 <rect x="10" y="20" width="80" height="70" rx="30" fill="#718244" stroke="#2d331b" strokeWidth="6" />
                 <circle cx="35" cy="45" r="8" fill="#1a1a1a" />
                 <circle cx="65" cy="45" r="8" fill="#1a1a1a" />
                 <path d="M 30 70 Q 50 75 70 70" fill="none" stroke="#2d331b" strokeWidth="5" strokeLinecap="round" />
               </svg>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}