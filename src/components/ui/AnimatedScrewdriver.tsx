"use client";
import { useEffect, useRef } from "react";
import anime from "animejs";

export default function AnimatedScrewdriver() {
  const screwdriverRef = useRef(null);

  useEffect(() => {
    anime({
      targets: screwdriverRef.current,
      translateX: ['100vw', '50vw'], 
      translateY: ['-200px', '20px'], 
      rotateZ: [1080, -25], 
      rotateX: [720, 0], 
      scale: [2.5, 1.2], 
      opacity: [0, 0.6], 
      duration: 3000,
      easing: 'easeOutElastic(1, 0.5)', 
      delay: 400
    });
  }, []);

  return (
    <div 
      ref={screwdriverRef} 
      // Las clases scale-50 sm:scale-75 md:scale-100 lo hacen responsive
      className="absolute top-1/2 left-0 z-10 pointer-events-none drop-shadow-2xl scale-50 sm:scale-75 md:scale-100 origin-left"
      style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
    >
      <svg width="300" height="80" viewBox="0 0 400 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="handle-grad" x1="0" y1="35" x2="0" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4c1d95" /> 
            <stop offset="30%" stopColor="#a855f7" /> 
            <stop offset="100%" stopColor="#2e1065" /> 
          </linearGradient>
          <linearGradient id="metal-grad" x1="0" y1="46" x2="0" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#71717a" />
            <stop offset="40%" stopColor="#f4f4f5" />
            <stop offset="100%" stopColor="#3f3f46" />
          </linearGradient>
          <linearGradient id="grip-grad" x1="0" y1="35" x2="0" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#18181b" />
            <stop offset="50%" stopColor="#3f3f46" />
            <stop offset="100%" stopColor="#09090b" />
          </linearGradient>
        </defs>
        <rect x="200" y="46" width="160" height="8" fill="url(#metal-grad)" rx="2" />
        <polygon points="360,46 385,48 395,50 385,52 360,54" fill="#27272a" />
        <path d="M190 40 H205 V60 H190 Z" fill="url(#metal-grad)" />
        <path d="M40 35 H190 A 5 5 0 0 1 195 40 V 60 A 5 5 0 0 1 190 65 H40 A 15 15 0 0 1 25 50 A 15 15 0 0 1 40 35 Z" fill="url(#handle-grad)" />
        <rect x="60" y="35" width="8" height="30" fill="url(#grip-grad)" opacity="0.8"/>
        <rect x="80" y="35" width="8" height="30" fill="url(#grip-grad)" opacity="0.8"/>
        <rect x="100" y="35" width="8" height="30" fill="url(#grip-grad)" opacity="0.8"/>
        <rect x="120" y="35" width="8" height="30" fill="url(#grip-grad)" opacity="0.8"/>
        <rect x="140" y="35" width="8" height="30" fill="url(#grip-grad)" opacity="0.8"/>
        <path d="M15 42 H25 V58 H15 A 8 8 0 0 1 7 50 A 8 8 0 0 1 15 42 Z" fill="url(#metal-grad)" />
      </svg>
    </div>
  );
}