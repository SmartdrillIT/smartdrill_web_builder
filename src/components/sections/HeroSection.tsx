"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import AnimatedScrewdriver from "../ui/AnimatedScrewdriver";
import QuickRepair from "../../layout/QuickRepair"; 
import { useLanguage } from "@/context/LanguageContext";

const fontImport = `@import url('https://fonts.googleapis.com/css2?family=Lobster&display=swap');`;

export default function HeroSection() {
  const { t } = useLanguage();
  const content = t("hero");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const titleTextRef = useRef<HTMLHeadingElement>(null);
  const highlightTextRef = useRef<HTMLSpanElement>(null);

  const creativeTitleStyle = {
    fontFamily: "'Lobster', cursive",
    textShadow: "4px 4px 0px #7c3aed"
  };

  const creativeHighlightStyle = {
    fontFamily: "'Lobster', cursive",
    textShadow: "4px 4px 0px #f97316"
  };

  // Efecto Matrix en cascada
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const chars = "01アイウエオカキクケコ①②③④⑤⑥⑦⑧⑨";
    const charArray = chars.split('');
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops: number[] = [];
    
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }
    
    function draw() {
      if (!ctx || !canvas) return;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#a855f7';
      ctx.font = `${fontSize}px monospace`;
      
      for (let i = 0; i < drops.length; i++) {
        const char = charArray[Math.floor(Math.random() * charArray.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }
    
    const interval = setInterval(draw, 50);
    
    gsap.to(canvas, {
      opacity: 0.3,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="relative pt-32 md:pt-40 pb-16 px-4 sm:px-6 border-b border-zinc-300 dark:border-zinc-800 overflow-hidden transition-colors duration-500 bg-white/30 dark:bg-black/30 backdrop-blur-md">
      <style>{fontImport}</style>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-30" />
      
      <AnimatedScrewdriver />

      <div className="relative z-50 max-w-7xl mx-auto flex flex-col lg:flex-row items-end justify-between gap-8 md:gap-12">
        <div className="w-full max-w-4xl relative">
          
          <h1 
            ref={titleTextRef}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-normal text-orange-500 transition-colors duration-500 relative z-20 pb-4 md:pb-6 leading-[1.1]"
            style={creativeTitleStyle}
          >
            {content.title} <br/>
            <span 
              ref={highlightTextRef}
              className="inline-block text-white"
              style={creativeHighlightStyle}
            >
              {content.highlight}
            </span>
          </h1>
          
          <motion.div 
            className="mt-6 md:mt-10 flex flex-col sm:flex-row gap-6 sm:items-center justify-end w-full relative z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <p className="font-tech text-base sm:text-lg text-zinc-700 dark:text-zinc-400 max-w-md leading-relaxed border-l-2 border-orange-500 pl-4 sm:pl-6 transition-colors duration-500 backdrop-blur-sm bg-white/10 dark:bg-black/10 rounded-r-lg">
              {content.description} 
            </p>
          </motion.div>

          <motion.div 
            className="flex justify-start lg:justify-end w-full lg:w-[175%] mt-8 lg:mt-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            <div className="w-full max-w-[100vw] overflow-x-hidden p-1">
               <QuickRepair />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}