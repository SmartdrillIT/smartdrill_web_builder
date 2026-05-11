"use client";

import { useState, useRef, useEffect } from "react";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; isBot: boolean }[]>([
    { text: "Hola! Bienvenido a Smart Drill. ¿En qué te podemos ayudar?", isBot: true }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { text: userMessage, isBot: false }]);
    setIsTyping(true);

    const conversationHistory = messages.map(msg => ({
      role: msg.isBot ? "assistant" : "user",
      content: msg.text
    }));

    try {
      const response = await fetch("http://localhost:5001/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, history: conversationHistory }),
      });

      const data = await response.json();
      setIsTyping(false);

      if (data.error) {
        setMessages(prev => [...prev, { text: data.error, isBot: true }]);
      } else if (data.reply) {
        setMessages(prev => [...prev, { text: data.reply, isBot: true }]);
      } else {
        setMessages(prev => [...prev, { text: "Respuesta vacía del servidor.", isBot: true }]);
      }
    } catch (error) {
      setIsTyping(false);
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { text: "Error de conexión. Verifica que el servidor esté corriendo.", isBot: true }]);
    }
  };

  return (
    /* Contenedor principal: Elevado a 105px en móviles para no tapar el buscador */
    <div className="fixed bottom-[105px] md:bottom-10 right-4 md:right-8 z-[110] flex flex-col items-end gap-4 pointer-events-none">
      
      {/* Chat Window */}
      {isOpen && (
        <div className="pointer-events-auto bg-zinc-950/80 backdrop-blur-[30px] rounded-[2rem] shadow-[0_25px_80px_rgba(0,0,0,0.7)] w-[90vw] max-w-[340px] h-[450px] flex flex-col overflow-hidden border border-white/10 origin-bottom-right transition-all">
          
          {/* Header */}
          <div className="border-b border-white/5 p-4 flex justify-between items-center bg-white/5">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_10px_rgba(249,115,22,0.8)]"></div>
              <span className="font-bold text-sm text-zinc-100 tracking-wide">Smart Drill Asistente</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white transition-colors p-1">
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}>
                <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-[13.5px] leading-relaxed shadow-sm ${
                  msg.isBot
                    ? "bg-zinc-900 border border-white/5 text-zinc-300 rounded-tl-sm"
                    : "bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-tr-sm"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-zinc-900 border border-white/5 px-4 py-3 rounded-2xl rounded-tl-sm">
                  <div className="flex gap-1.5 items-center h-2">
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-white/5 bg-zinc-900/50">
            <div className="flex gap-2 bg-zinc-950/50 p-1.5 rounded-[1.5rem] border border-white/5 focus-within:border-orange-500/30 transition-colors">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Escribe tu mensaje..."
                className="flex-1 px-3 py-2 bg-transparent text-[14px] text-zinc-100 focus:outline-none placeholder:text-zinc-600"
              />
              <button
                onClick={handleSend}
                className="bg-orange-600 text-white p-2.5 rounded-full hover:bg-orange-500 transition-colors flex items-center justify-center disabled:opacity-50"
                disabled={!input.trim()}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button Premium */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto bg-zinc-900/80 backdrop-blur-xl border border-white/10 text-zinc-300 w-[52px] h-[52px] rounded-full shadow-[0_15px_35px_rgba(0,0,0,0.5)] flex items-center justify-center hover:bg-zinc-800 hover:border-orange-500/50 hover:text-orange-500 transition-all duration-300 hover:scale-105 active:scale-95 group"
      >
        {isOpen ? (
           <span className="text-xl">✕</span>
        ) : (
          <svg className="w-6 h-6 transition-transform group-hover:-rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
        )}
      </button>
    </div>
  );
}