"use client";

import React from "react";
// 1. Añade 'Variants' a la importación
import { motion, Variants } from "framer-motion"; 
import { Activity, Sparkles, ArrowDownRight } from "lucide-react";

// 2. Asígnale el tipo ': Variants' a tus objetos de animación
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

export default function AnimatedServices() {
  return (
    <div className="relative z-10 w-full pb-28">
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 md:pt-40 pb-16 px-6 border-b border-zinc-300 dark:border-zinc-800 overflow-hidden">
        <div className="absolute inset-0 bg-grid-tech opacity-[0.4] pointer-events-none" />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-end justify-between gap-12 relative z-20">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-3xl">
            <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-4 text-purple-600 dark:text-purple-400">
              <Sparkles className="w-5 h-5" />
              <span className="text-sm uppercase tracking-widest font-bold font-cyber">Soluciones Profesionales</span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="font-cyber text-5xl md:text-7xl lg:text-8xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter leading-[0.9]">
              Nuestros <br/>
              <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-zinc-900 dark:to-zinc-200 mt-2">
                Servicios
              </span>
            </motion.h1>
            
            <motion.div variants={fadeInUp} className="mt-10 flex flex-col sm:flex-row gap-6 sm:items-center">
              <p className="font-tech text-lg text-zinc-700 dark:text-zinc-400 max-w-2xl leading-relaxed border-l-2 border-purple-500 pl-6">
                Ofrecemos soluciones técnicas de alta calidad. Especialistas en <span className="font-cyber font-bold text-zinc-900 dark:text-zinc-200 uppercase tracking-wide">reparación</span> para celulares y computadoras con entrega inmediata y garantía.
              </p>
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
                <ArrowDownRight className="w-10 h-10 text-zinc-400 dark:text-zinc-600 hidden sm:block" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- GRID TIPO BENTO BOX --- */}
      <section className="max-w-7xl mx-auto px-6 pt-24">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16">
          <h2 className="font-cyber text-2xl md:text-4xl font-bold text-zinc-900 dark:text-white uppercase tracking-widest flex items-center gap-4 mb-4">
            <div className="bg-zinc-900 dark:bg-zinc-800 p-2 text-white transform -rotate-6 shadow-lg shadow-purple-500/20">
              <Activity size={24} />
            </div>
            Servicios específicos
          </h2>
          <p className="font-tech text-zinc-600 dark:text-zinc-400 max-w-2xl md:ml-16">
            Soluciones concretas para problemas frecuentes en smartphones.
          </p>
        </motion.div>

        {/* BENTO GRID: auto-rows define la altura base. Los elementos ocuparán diferentes espacios */}
        <motion.div 
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[280px]"
        >
          {servicesData.map((service, index) => {
            // Lógica del Bento Box: Hacemos que algunas tarjetas sean más grandes
            const isWide = index === 0 || index === 7; // Google y Display ocupan 2 columnas
            const isTall = index === 2; // Reparación PC ocupa 2 filas

            return (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                className={`
                  ${isWide ? 'md:col-span-2' : 'col-span-1'} 
                  ${isTall ? 'md:row-span-2' : 'row-span-1'}
                `}
              >
                <ServiceCardCyber {...service} isTall={isTall} />
              </motion.div>
            );
          })}
        </motion.div>
      </section>
    </div>
  );
}

// --- TARJETA CYBERPUNK ---
function ServiceCardCyber({ title, desc, img, isTall }: { title: string; desc: string; img: string, isTall: boolean }) {
  return (
    <div className="group relative h-full w-full overflow-hidden rounded-xl border border-zinc-300 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 transition-all duration-500 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10">
      
      {/* Imagen de fondo con Zoom */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1 opacity-80 dark:opacity-60" />
      </div>

      {/* Gradientes para legibilidad */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-100 via-zinc-100/80 to-transparent dark:from-[#050505] dark:via-[#050505]/80 dark:to-transparent"></div>
      
      {/* Brillo morado al hacer hover */}
      <div className="absolute inset-0 bg-purple-600/0 group-hover:bg-purple-600/10 transition-colors duration-500"></div>

      {/* Contenido */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="transform transition-transform duration-500 translate-y-2 group-hover:translate-y-0">
          {/* Decorador Tech */}
          <div className="w-8 h-1 bg-purple-600 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <h3 className="font-cyber text-xl md:text-2xl font-bold uppercase tracking-wide text-zinc-900 dark:text-white mb-2 leading-tight">
            {title}
          </h3>
          <p className={`font-tech text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed ${isTall ? 'line-clamp-none' : 'line-clamp-2 md:line-clamp-3'}`}>
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
}

// --- DATOS INTACTOS ---
const servicesData = [
  { title: "Google", desc: "Si te olvidaste tu cuenta Google, te ayudamos.", img: "https://img2.elyerromenu.com/images/serviciotmc-dtd/eliminar-cuenta-google-frp-en-dispositivos-modernos/img.webp" },
  { title: "Mantenimiento", desc: "Tratamiento de placas y conectores tras contacto con líquidos.", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop" },
  { title: "Reparación de Computadoras", desc: "Diagnóstico, reparación de hardware y software en multimarcas: Dell, Lenovo, HP, Acer, etc.", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop" },
  { title: "Cambio de pin de carga", desc: "Cambio de pin de carga, placas de carga para dispositivos Android y iOS, de todos los modelos.", img: "https://s.alicdn.com/@sc04/kf/Hfe9a62547f354e7cb713cdc84f6c2b9cR/251097027/Hfe9a62547f354e7cb713cdc84f6c2b9cR.jpg" },
  { title: "Cambio de baterías", desc: "Cambio de baterías para dispositivos Android y iOS, de todos los modelos.", img: "https://s.alicdn.com/@sc02/kf/HTB1LzGmXPLuK1Rjy0Fhq6xpdFXa1/231480107/HTB1LzGmXPLuK1Rjy0Fhq6xpdFXa1.jpg" },
  { title: "Eliminación de virus", desc: "Limpieza de malware y optimización del rendimiento general.", img: "https://enhacke.com/franquias/2/7243025/editor-html/12818384.jpg" },
  { title: "Camaras", desc: "Cambio de cámaras y vidrios para dispositivos Android y iOS, de todos los modelos.", img: "https://img.freepik.com/fotos-premium/ranura-camara-celular-desarmada_663363-439.jpg" },
  { title: "Display, pantalla, modulo LCD", desc: "Cambio de display de las diferentes calidades: TFT, INCELL, OLED, AMOLED, ORIGINAL, con o sin marco, para dispositivos Android y iOS, de todos los modelos.", img: "/Display.jpg" },
  { title: "Micro soldadura", desc: "Cambios de FPC, ICE o CRISTAL, Condensadores, Filtros de señal, Aplificadores de señal, ICE de carga.", img: "https://i0.wp.com/www.rapidmovil.es/wp-content/uploads/2020/12/motherboard_banner1-e1608386959676.jpg?fit=768%2C320&ssl=1" },
  { title: "Altavoz - Microfono - Antenas", desc: "Cambio para todas las marcas y modelos de dispositivos Android y iOS.", img: "/ParlanteMicrofono.png" },
  { title: "Venta de Chips", desc: "Chips de Claro, Movistar, Tuenti.", img: "/Chips.png" },
  { title: "Accesorios", desc: "Venta de cargadores, micas, cables, adaptadores, etc, en las diferentes marcas y modelos de dispositivos Android y iOS.", img: "/Accesorios.png" },
  { title: "Reballing", desc: "Soldadura de componentes (CPU, memoria, IC de carga) en la placa base, de todos los modelos.", img: "https://i.ytimg.com/vi/CTm72Ey09To/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGFUgXChlMA8=&rs=AOn4CLC6Y0D0Ja16DXr-3yCpLKdFTNreqA" },
];