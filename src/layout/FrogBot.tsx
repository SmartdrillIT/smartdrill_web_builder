// 'use client';

// import { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { X, Send } from "lucide-react";
// import AnimatedFrog from "../components/ui/AnimatedFrog";

// export default function FrogBot() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [botState, setBotState] = useState<"idle" | "typing" | "thinking" | "happy">("idle");
//   const [messages, setMessages] = useState([
//     { sender: "bot", text: "¡Hola! Soy el técnico. ¿En qué dispositivo o reparación te ayudo el dia de hoy?" }
//   ]);
//   const [input, setInput] = useState("");
//   const messagesEndRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const knowledgeBase: Record<string, string> = {
//     "samsung": "Reparamos toda la línea Galaxy. Cambios de display desde $25 y pines de carga desde $10.",
//   };

//   const handleSend = () => {
//     if (!input.trim()) return;
    
//     const userMsg = input.toLowerCase();
//     setMessages(prev => [...prev, { sender: "user", text: input }]);
//     setInput("");
//     setBotState("thinking");

//     setTimeout(() => {
//       setBotState("typing");
//       setTimeout(() => {
//         let botReply = "Mmm... no estoy seguro de ese precio. ¡Mejor escríbenos al WhatsApp y te daremos una cotización exacta!";
        
//         for (const [key, reply] of Object.entries(knowledgeBase)) {
//           if (userMsg.includes(key)) {
//             botReply = reply;
//             break;
//           }
//         }
//         setMessages(prev => [...prev, { sender: "bot", text: botReply }]);
//         setBotState("happy");
        
//         setTimeout(() => setBotState("idle"), 2500);
//       }, 1800); 
//     }, 1200); 
//   };

//   return (
//     <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[95] flex flex-col items-end font-sans">
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div 
//             initial={{ opacity: 0, y: 50, scale: 0.9, originY: 1, originX: 1 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: 20, scale: 0.9 }}
//             className="mb-4 w-[calc(100vw-2rem)] sm:w-96 max-w-sm bg-[#f7eedc] dark:bg-zinc-900 border-4 border-[#2d2d2d] rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col"
//           >
//             <div className="bg-[#f0e3c8] dark:bg-zinc-800 h-32 sm:h-36 relative border-b-4 border-[#2d2d2d] overflow-hidden">
//                 <button 
//                   onClick={() => setIsOpen(false)} 
//                   className="absolute top-2 right-2 z-20 bg-red-500 text-white p-1 rounded-md border-2 border-[#2d2d2d] hover:bg-red-600 transition-colors"
//                 >
//                   <X size={16} strokeWidth={3} />
//                 </button>
//                 <div className="absolute inset-0 pt-4">
//                   <AnimatedFrog state={botState} />
//                 </div>
//             </div>
            
//             <div className="h-56 sm:h-60 p-3 sm:p-4 overflow-y-auto flex flex-col gap-3 text-sm bg-white dark:bg-zinc-900">
//               {messages.map((msg, idx) => (
//                 <motion.div 
//                   key={idx}
//                   initial={{ opacity: 0, x: msg.sender === "user" ? 20 : -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   className={`max-w-[85%] p-3 rounded-2xl border-2 border-[#2d2d2d] font-medium shadow-[2px_2px_0px_rgba(45,45,45,1)] ${
//                     msg.sender === "user" 
//                     ? "bg-[#6c8cd5] text-white self-end rounded-br-none" 
//                     : "bg-[#e5e7eb] dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 self-start rounded-bl-none"
//                   }`}
//                 >
//                   {msg.text}
//                 </motion.div>
//               ))}
//               {botState === "typing" && (
//                 <div className="bg-[#e5e7eb] dark:bg-zinc-700 border-2 border-[#2d2d2d] text-zinc-600 dark:text-zinc-300 self-start p-3 rounded-2xl rounded-bl-none shadow-[2px_2px_0px_rgba(45,45,45,1)] flex gap-1 items-center">
//                   <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce"></span>
//                   <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce delay-75"></span>
//                   <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce delay-150"></span>
//                 </div>
//               )}
//               <div ref={messagesEndRef} />
//             </div>

//             <div className="p-3 bg-[#f0e3c8] dark:bg-zinc-800 border-t-4 border-[#2d2d2d] flex gap-2">
//               <input 
//                 type="text" 
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 onKeyDown={(e) => e.key === 'Enter' && handleSend()}
//                 placeholder="Escribe tu consulta..."
//                 className="flex-1 bg-white dark:bg-zinc-900 border-2 border-[#2d2d2d] rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#6c8cd5] shadow-[inset_2px_2px_0px_rgba(0,0,0,0.1)] font-medium text-zinc-800 dark:text-white"
//                 disabled={botState === "typing" || botState === "thinking"}
//               />
//               <button 
//                 onClick={handleSend}
//                 disabled={!input.trim() || botState === "typing" || botState === "thinking"}
//                 className="bg-[#718244] text-white p-2 rounded-xl border-2 border-[#2d2d2d] shadow-[2px_2px_0px_rgba(45,45,45,1)] hover:translate-y-[2px] hover:shadow-none disabled:opacity-50 disabled:hover:translate-y-0 transition-all"
//               >
//                 <Send className="w-[18px] h-[18px] sm:w-5 sm:h-5" strokeWidth={2.5} />
//               </button>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <AnimatePresence>
//         {!isOpen && (
//           <motion.button
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             exit={{ scale: 0 }}
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             onClick={() => setIsOpen(true)}
//             className="relative group flex items-end gap-3"
//           >
//             <span className="hidden sm:block bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white px-3 py-2 rounded-xl rounded-br-none text-sm font-bold border-2 border-[#2d2d2d] shadow-[4px_4px_0px_rgba(0,0,0,0.2)] absolute right-16 bottom-8 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
//               Hola!, tienes alguna duda?
//             </span>
            
//             <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#f0e3c8] rounded-full border-4 border-[#2d2d2d] shadow-[4px_4px_0px_rgba(0,0,0,0.2)] overflow-hidden flex items-center justify-center pt-3 sm:pt-4">
//                <svg viewBox="0 0 100 100" className="w-12 h-12 sm:w-14 sm:h-14">
//                  <rect x="10" y="20" width="80" height="70" rx="30" fill="#718244" stroke="#2d331b" strokeWidth="6" />
//                  <circle cx="35" cy="45" r="8" fill="#1a1a1a" />
//                  <circle cx="65" cy="45" r="8" fill="#1a1a1a" />
//                  <path d="M 30 70 Q 50 75 70 70" fill="none" stroke="#2d331b" strokeWidth="5" strokeLinecap="round" />
//                </svg>
//             </div>
//           </motion.button>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }