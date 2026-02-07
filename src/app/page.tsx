import PhoneShowcase from "../components/PhoneShowcase";
import ServicesGrid from "../components/ServicesGrid";
import { MessageCircle, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <main className="font-sans min-h-screen bg-background text-foreground selection:bg-emerald-500/30">
      
      {/* --- BOTÓN FLOTANTE WHATSAPP --- */}
      {/* Reemplaza TU_NUMERO con tu número real */}
      <a href="https://wa.me/TU_NUMERO" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 group">
        {/* Efecto de onda (ping) */}
        <div className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-20 group-hover:opacity-30" />
        {/* Botón principal */}
        <div className="relative bg-emerald-600 text-white p-3.5 rounded-full shadow-lg hover:bg-emerald-500 transition-all hover:scale-105 hover:shadow-emerald-500/30 flex items-center gap-3 overflow-hidden">
            <MessageCircle className="w-7 h-7" />
            {/* Texto que se expande al pasar el mouse */}
            <span className="max-w-0 opacity-0 group-hover:max-w-xs group-hover:opacity-100 transition-all duration-500 whitespace-nowrap font-bold text-sm mr-2">
                ¡Consultar ahora!
            </span>
        </div>
      </a>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 text-center px-6 overflow-hidden">
        {/* Luz de fondo decorativa */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[400px] bg-emerald-500/15 blur-[150px] rounded-full -z-10 pointer-events-none" />

        <div className="mx-auto max-w-4xl flex flex-col items-center">
          {/* Badge pequeño */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-sm font-semibold mb-6 backdrop-blur-sm shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            Servicio Técnico Especializado
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-6 leading-[1.1]">
            Devolvemos la vida a<br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400">
              tu tecnología.
            </span>
          </h1>
          
          <p className="mx-auto max-w-xl text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
            Expertos en reparación de hardware, micro-soldadura y software. 
            Diagnóstico transparente y repuestos de calidad original.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
             <button className="bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 px-8 py-3.5 rounded-full font-bold transition-colors shadow-lg hover:shadow-xl flex items-center gap-2">
                Ver Servicios
             </button>
             <button className="px-8 py-3.5 rounded-full font-bold border-2 border-zinc-200 bg-white/50 text-zinc-900 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 transition-all backdrop-blur-sm flex items-center gap-2">
                Solicitar Presupuesto
             </button>
          </div>
        </div>
      </section>

      {/* --- SHOWCASE 3D --- */}
      {/* Este componente tiene una altura grande (600vh) para controlar el scroll */}
      <PhoneShowcase />

      {/* --- SECCIÓN DE SERVICIOS Y CONTENIDO --- */}
      <div className="relative z-20 bg-zinc-50 dark:bg-zinc-950 mt-[-1px]">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/20 to-transparent" />
        
        {/* Grid de servicios (Tu componente existente) */}
        <div className="py-28 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4 text-center">Nuestros Servicios</h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-center mb-16 max-w-2xl mx-auto">Soluciones integrales para los problemas más comunes y complejos de tus dispositivos.</p>
                <ServicesGrid />
            </div>
        </div>
        
        {/* Banner de Confianza (Bento Box Style) */}
        <section className="mx-auto max-w-5xl px-6 pb-32">
          <div className="grid gap-4 rounded-[2.5rem] p-4 sm:grid-cols-2 bg-white/50 dark:bg-zinc-900/50 border border-black/5 dark:border-white/10 backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.05)] dark:shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            
            {/* Caja 1: Calidad */}
            <div className="p-10 flex flex-col justify-center rounded-[2rem] bg-gradient-to-br from-zinc-100 to-zinc-200/50 dark:from-zinc-800 dark:to-zinc-900/50 border border-black/5 dark:border-white/5 relative overflow-hidden group">
              {/* Efecto de brillo al hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <CheckCircle2 className="w-12 h-12 text-emerald-600 dark:text-emerald-500 mb-6 shadow-sm" />
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">Repuestos Premium</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                Utilizamos componentes de calidad original para garantizar la durabilidad. 
                <span className="text-emerald-600 dark:text-emerald-400 block mt-2">Garantía escrita de 90 días.</span>
              </p>
            </div>

            {/* Caja 2: Rapidez */}
            <div className="p-10 flex flex-col justify-center rounded-[2rem] bg-zinc-100/30 dark:bg-zinc-900/30 border border-black/5 dark:border-white/5 relative overflow-hidden group">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.1),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               
               <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600 dark:text-emerald-500"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
               </div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">Reparaciones Express</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                Cambios de pantalla y batería en el acto (según modelo).
                <span className="block text-zinc-900 dark:text-white mt-2">Tu tiempo vale oro.</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}