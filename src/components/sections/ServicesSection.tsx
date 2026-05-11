'use client';

import React from "react";
import { motion } from "framer-motion"; 
import { PenTool, CheckCircle2, ChevronRight } from "lucide-react";

// --- Datos Originales ---
const servicesData = [
  { title: "Google", desc: "Si te olvidaste tu cuenta Google, te ayudamos.", img: "https://img2.elyerromenu.com/images/serviciotmc-dtd/eliminar-cuenta-google-frp-en-dispositivos-modernos/img.webp", size: "wide" },
  { title: "Mantenimiento", desc: "Tratamiento de placas y conectores tras contacto con líquidos.", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop", size: "normal" },
  { title: "Reparación PC", desc: "Diagnóstico y reparación de hardware/software multimarcas.", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop", size: "tall" },
  { title: "Pin de Carga", desc: "Cambio de pin y placas de carga para Android y iOS.", img: "https://s.alicdn.com/@sc04/kf/Hfe9a62547f354e7cb713cdc84f6c2b9cR/251097027/Hfe9a62547f354e7cb713cdc84f6c2b9cR.jpg", size: "normal" },
  { title: "Baterías", desc: "Cambio de baterías para todos los modelos Android y iOS.", img: "https://s.alicdn.com/@sc02/kf/HTB1LzGmXPLuK1Rjy0Fhq6xpdFXa1/231480107/HTB1LzGmXPLuK1Rjy0Fhq6xpdFXa1.jpg", size: "normal" },
  { title: "Micro Soldadura", desc: "Cambios de FPC, IC de carga, condensadores y filtros.", img: "https://i0.wp.com/www.rapidmovil.es/wp-content/uploads/2020/12/motherboard_banner1-e1608386959676.jpg?fit=768%2C320&ssl=1", size: "wide" },
  { title: "Pantallas", desc: "Cambio de display calidad OLED, AMOLED y Original.", img: "/Display.jpg", size: "normal" },
  { title: "Reballing", desc: "Soldadura de componentes (CPU, memoria) en placa base.", img: "https://i.ytimg.com/vi/CTm72Ey09To/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGFUgXChlMA8=&rs=AOn4CLC6Y0D0Ja16DXr-3yCpLKdFTNreqA", size: "normal" },
];

export default function ServicesPagePremium() {
  
  // Función para scroll suave
  const scrollToServices = () => {
    const element = document.getElementById('servicios');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Función para WhatsApp
  const contactWhatsApp = () => {
    // 593 es el código de Ecuador, ajusta si es necesario
    window.open("https://wa.me/593987980898", "_blank");
  };

  return (
    <div className="bg-[#f5f5f7] dark:bg-black min-h-screen font-sans transition-colors duration-500 selection:bg-blue-500/30">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center z-10 max-w-4xl"
        >
          <h2 className="text-blue-600 dark:text-blue-500 font-semibold tracking-widest uppercase text-xs md:text-sm mb-6">
            SmartDrill Service
          </h2>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-zinc-900 dark:text-white tracking-tighter leading-[0.9]">
            Reparación. <br />
            <span className="text-zinc-400 dark:text-zinc-600">Al milímetro.</span>
          </h1>
          <p className="mt-8 text-xl md:text-2xl text-zinc-500 dark:text-zinc-400 font-medium max-w-2xl mx-auto leading-relaxed">
            No es solo una reparación. Es devolverle la vida a la tecnología que usas todos los días.
          </p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12"
          >
            {/* BOTÓN CONECTADO AL SCROLL */}
            <button 
              onClick={scrollToServices}
              className="bg-zinc-900 dark:bg-white text-white dark:text-black rounded-full px-8 py-4 font-semibold text-lg hover:scale-105 transition-transform flex items-center gap-2 mx-auto"
            >
              Conocer servicios <ChevronRight size={20} />
            </button>
          </motion.div>
        </motion.div>

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/40 via-[#f5f5f7] to-[#f5f5f7] dark:from-blue-900/20 dark:via-black dark:to-black z-0 pointer-events-none" />
      </section>

      {/* 2. FILOSOFÍA */}
      <section className="py-32 px-6 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-tight text-zinc-900 dark:text-white"
          >
            Hacemos lo complejo, <span className="text-blue-600">simple</span>.
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-24">
            {[
              { title: "Diagnóstico Exacto", text: "Herramientas de última generación para encontrar el problema real." },
              { title: "Calidad Original", text: "Usamos pantallas OLED, AMOLED y componentes de la más alta fidelidad." },
              { title: "Garantía Total", text: "Tu tranquilidad es primero. Cada reparación está respaldada." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="border-t border-zinc-200 dark:border-zinc-800 pt-6"
              >
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-zinc-500 font-medium leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BENTO GRID (Añadido ID "servicios") */}
      <section id="servicios" className="py-32 px-6 scroll-mt-20">
        <div className="max-w-6xl mx-auto mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Todo lo que necesitas.</h2>
          <p className="text-xl text-zinc-500">Soluciones específicas para cada problema de tu dispositivo.</p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[320px]"
        >
          {servicesData.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </motion.div>
      </section>

      {/* 4. EL PROCESO */}
      <section className="py-32 px-6 bg-zinc-900 dark:bg-[#111] text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Nuestra forma de trabajar.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ProcessCard 
              icon={<Search size={40} className="text-blue-500" />}
              step="01"
              title="Diagnóstico"
              desc="Evaluamos tu equipo a fondo para darte un presupuesto exacto."
            />
            <ProcessCard 
              icon={<PenTool size={40} className="text-blue-500" />}
              step="02"
              title="Reparación"
              desc="Técnicos aplican micro-soldadura con precisión quirúrgica."
            />
            <ProcessCard 
              icon={<CheckCircle2 size={40} className="text-blue-500" />}
              step="03"
              title="Entrega"
              desc="Testeamos todas las funciones antes de devolvértelo."
            />
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION FINAL */}
      <section className="py-40 px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
            Listo para reparar.
          </h2>
          <p className="text-2xl text-zinc-500 mb-12 font-medium">
            Trae tu equipo hoy. Lo dejamos como nuevo.
          </p>
          {/* BOTÓN WHATSAPP CONECTADO */}
          <button 
            onClick={contactWhatsApp}
            className="bg-blue-600 text-white rounded-full px-10 py-5 font-bold text-xl hover:bg-blue-700 transition-colors shadow-2xl shadow-blue-500/20"
          >
            Contactar por WhatsApp
          </button>
        </motion.div>
      </section>

    </div>
  );
}

// --- Componentes Secundarios (Se mantienen igual) ---

function ServiceCard({ title, desc, img, size }: any) {
  const gridClasses = { wide: "lg:col-span-2", tall: "lg:row-span-2", normal: "" }[size as "wide" | "tall" | "normal"] || "";

  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
      whileHover={{ scale: 0.98 }}
      className={`group relative overflow-hidden rounded-[2.5rem] bg-white dark:bg-[#1c1c1e] border border-zinc-200 dark:border-zinc-800 transition-all duration-500 ${gridClasses}`}
    >
      <div className="absolute inset-0 z-0">
        <img 
          src={img} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop"; }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-white/90 dark:to-[#1c1c1e]/90 dark:via-black/40" />
      </div>
      <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
        <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">{title}</h3>
        <p className="text-zinc-700 dark:text-zinc-300 text-sm font-medium">{desc}</p>
      </div>
    </motion.div>
  );
}

function ProcessCard({ icon, step, title, desc }: any) {
  return (
    <div className="bg-zinc-800/50 dark:bg-[#1c1c1e] p-10 rounded-[2.5rem] border border-zinc-700/50 hover:bg-zinc-800 transition-colors">
      <div className="flex justify-between items-start mb-12">
        {icon}
        <span className="text-2xl font-black text-zinc-600">{step}</span>
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-zinc-400 font-medium">{desc}</p>
    </div>
  );
}

function Search(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
}