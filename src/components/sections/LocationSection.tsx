"use client";
import { motion } from "framer-motion";
import { MapPin, ArrowDownRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function LocationSection() {
  const { t } = useLanguage();
  const content = t("location");

  return (
    <section className="relative z-40 bg-[#dce0e6] dark:bg-[#050505] border-t border-zinc-300 dark:border-zinc-800 transition-colors duration-500 py-24">
      <div className="max-w-7xl mx-auto px-6">
          <motion.h2 
              className="font-cyber text-2xl md:text-4xl font-bold text-zinc-900 dark:text-white uppercase tracking-widest flex items-center gap-4 mb-16"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-zinc-900 dark:bg-zinc-800 p-2 text-white transform rotate-3">
                <MapPin size={24} />
              </div>
              {content.title}
            </motion.h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
              <motion.div 
                className="flex flex-col justify-center space-y-8 p-8 border border-zinc-300 dark:border-zinc-800 rounded-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm shadow-lg"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                  <div>
                      <h3 className="font-tech text-purple-600 dark:text-purple-400 font-bold uppercase tracking-wider mb-2 text-sm">{content.baseTitle}</h3>
                      <p className="text-zinc-800 dark:text-zinc-300 font-sans text-lg">
                          <span className="font-bold text-purple-500 text-xl tracking-tight">{content.addressCode}</span><br/>
                          {content.addressStreet}<br/>
                          {content.addressCity}
                      </p>
                  </div>

                  <div>
                      <h3 className="font-tech text-purple-600 dark:text-purple-400 font-bold uppercase tracking-wider mb-2 text-sm">{content.scheduleTitle}</h3>
                      <ul className="text-zinc-800 dark:text-zinc-300 font-sans space-y-2">
                          <li className="flex justify-between border-b border-zinc-300 dark:border-zinc-700 pb-1">
                            <span>{content.days.week}</span> 
                            <span className="font-tech text-zinc-900 dark:text-white">09:00 - 18:00</span>
                          </li>
                          <li className="flex justify-between border-b border-zinc-300 dark:border-zinc-700 pb-1 pt-1">
                            <span>{content.days.saturday}</span> 
                            <span className="font-tech text-zinc-900 dark:text-white">10:00 - 14:00</span>
                          </li>
                          <li className="flex justify-between pt-1 text-zinc-500">
                            <span>{content.days.sunday}</span> 
                            <span className="font-tech text-red-500/50 italic">{content.status.closed}</span>
                          </li>
                      </ul>
                  </div>

                  <div className="pt-4">
                        <a 
                        href="https://www.google.com/maps/search/?api=1&query=-0.268841,-78.527817" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black px-8 py-3 rounded-xl font-bold hover:scale-105 transition-all shadow-xl shadow-purple-500/10 active:scale-95"
                        >
                          {content.cta} <ArrowDownRight size={18} />
                        </a>
                  </div>
              </motion.div>

              <motion.div 
                className="w-full h-[450px] lg:h-auto rounded-3xl overflow-hidden border border-zinc-300 dark:border-zinc-800 relative shadow-2xl group"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                  <iframe 
                    src={`https://maps.google.com/maps?q=-0.268841,-78.527817&hl=es&z=17&output=embed`} 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale-[0.2] dark:invert dark:grayscale-[0.8] dark:contrast-[1.2] transition-all duration-700 hover:grayscale-0 dark:hover:grayscale-[0.3]"
                  ></iframe>
                  
                  <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/10 dark:ring-white/10 rounded-3xl z-20" />
              </motion.div>

            </div>
      </div>
    </section>
  );
}