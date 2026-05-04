"use client";
import { motion } from "framer-motion";

export default function BrandsCarousel() {
  const brands = [
    { name: 'Apple', src: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
    { name: 'Samsung', src: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Samsung_wordmark.svg' },
    { name: 'Xiaomi', src: 'https://1000marcas.net/wp-content/uploads/2019/12/Xiaomi-Logo.png', customClass: 'scale-[1.8]' },
    { name: 'Huawei', src: '/Marcas/Huawei.jpg' },
    { name: 'Motorola', src: '/Marcas/Motorola.png' },
    { name: 'Sony', src: '/Marcas/SONY.png' },
  ];

  return (
    <motion.div 
      className="w-full py-10 overflow-hidden relative transition-colors duration-500 z-40"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div className="flex w-[200%] animate-scroll hover:[animation-play-state:paused]">
          {[...Array(2)].map((_, i) => (
              <div key={i} className="flex justify-around w-full items-center px-4 gap-8 md:gap-16">
                  {brands.map((brand, idx) => (
                      <div 
                        key={`${brand.name}-${idx}`} 
                        className="flex items-center justify-center w-28 md:w-40 h-12 md:h-16 opacity-40 hover:opacity-100 hover:scale-110 transition-all duration-300 shrink-0 grayscale hover:grayscale-0 cursor-pointer"
                      >
                          <img 
                            src={brand.src} 
                            alt={brand.name} 
                            className={`max-w-full max-h-full object-contain dark:invert transition-transform duration-500 ${brand.customClass || ''}`} 
                          />
                      </div>
                  ))}
              </div>
          ))}
      </div>
      
      <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#dce0e6] dark:from-[#050505] to-transparent z-10 pointer-events-none transition-colors duration-500" />
      <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#dce0e6] dark:from-[#050505] to-transparent z-10 pointer-events-none transition-colors duration-500" />
    </motion.div>
  );
}