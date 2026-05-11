// "use client";

// import { motion } from "framer-motion";

// interface AnimatedFrogProps {
//   state: "idle" | "typing" | "thinking" | "happy";
// }

// export default function AnimatedFrog({ state }: AnimatedFrogProps) {
//   const armVariants = {
//     idle: { y: 0, rotate: 0 },
//     typing: { y: [0, -4, 0], rotate: [0, -5, 0], transition: { repeat: Infinity, duration: 0.15, ease: "easeInOut" } },
//     thinking: { y: -5, rotate: -10 },
//     happy: { y: -10, rotate: -20 }
//   };
  
//   const rightArmVariants = {
//     idle: { y: 0, rotate: 0 },
//     typing: { y: [0, -5, 0], rotate: [0, 5, 0], transition: { repeat: Infinity, duration: 0.18, ease: "easeInOut", delay: 0.05 } },
//     thinking: { y: 0, rotate: 0 },
//     happy: { y: -15, rotate: 20 }
//   };
  
//   const eyeVariants = {
//     idle: { scaleY: [1, 1, 0.1, 1, 1], transition: { repeat: Infinity, duration: 4, times: [0, 0.45, 0.5, 0.55, 1] } },
//     typing: { scaleY: 1 },
//     thinking: { x: -3, y: -5, scaleY: 1 },
//     happy: { scaleY: [1, 0.2, 1], transition: { repeat: Infinity, duration: 2 } }
//   };
  
//   const mouthVariants = {
//     idle: { d: "M 110 70 Q 130 75 150 70" },
//     typing: { d: "M 110 70 Q 130 72 150 70" },
//     thinking: { d: "M 115 70 Q 125 65 135 70" },
//     happy: { d: "M 110 65 Q 130 85 150 65" }
//   };
  
//   const blushVariants = {
//     idle: { opacity: 0 },
//     typing: { opacity: 0 },
//     thinking: { opacity: 0 },
//     happy: { opacity: 0.5 }
//   };

//   return (
//     <div className="w-full h-full flex items-end justify-center drop-shadow-xl relative">
//       <svg viewBox="0 0 200 150" className="w-full h-full" overflow="visible">
//         <path d="M 160 50 Q 190 50 185 120 L 160 120 Z" fill="#4a4a4a" stroke="#2d2d2d" strokeWidth="4" strokeLinejoin="round" />
//         <path d="M 90 120 Q 80 80 120 75 Q 170 80 165 120 Z" fill="#3b5998" stroke="#1e2d4d" strokeWidth="4" />
//         <path d="M 115 75 L 125 95 L 135 75 Z" fill="#ffffff" stroke="#1e2d4d" strokeWidth="2" />
//         <path d="M 120 85 L 125 115 L 130 85 Z" fill="#b33939" stroke="#1e2d4d" strokeWidth="2" strokeLinejoin="round" />
//         <path d="M 122 80 L 128 80 L 125 85 Z" fill="#802020" />
//         <rect x="85" y="25" width="80" height="60" rx="30" fill="#718244" stroke="#2d331b" strokeWidth="4" />
//         <motion.ellipse cx="115" cy="45" rx="6" ry="8" fill="#1a1a1a" variants={eyeVariants} animate={state} />
//         <motion.ellipse cx="145" cy="45" rx="6" ry="8" fill="#1a1a1a" variants={eyeVariants} animate={state} />
//         <motion.ellipse cx="100" cy="60" rx="8" ry="4" fill="#ff7675" variants={blushVariants} animate={state} />
//         <motion.ellipse cx="160" cy="60" rx="8" ry="4" fill="#ff7675" variants={blushVariants} animate={state} />
//         <motion.path variants={mouthVariants} animate={state} fill="none" stroke="#2d331b" strokeWidth="4" strokeLinecap="round" />
//         <path d="M 175 110 L 172 125 L 188 125 L 185 110 Z" fill="#e0e0e0" stroke="#2d2d2d" strokeWidth="2" strokeLinejoin="round" />
//         <path d="M 185 113 Q 192 113 192 118 Q 192 122 187 122" fill="none" stroke="#2d2d2d" strokeWidth="2" strokeLinecap="round" />
//         <path d="M 175 112 Q 180 115 185 112" fill="#6d4c41" />
//         <motion.path d="M 178 105 Q 182 100 178 95" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" animate={{ y: [0, -5, 0], opacity: [0.3, 0.8, 0.3] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} />
//         <path d="M 10 50 L 75 50 L 75 120 L 10 120 Z" fill="#a0a0a0" stroke="#4a4a4a" strokeWidth="4" strokeLinejoin="round" />
//         <path d="M 15 55 L 70 55 L 70 115 L 15 115 Z" fill="#808080" />
//         <path d="M 35 80 Q 42 70 50 80 Q 50 90 42 90 Q 35 90 35 80 Z" fill="#4a4a4a" />
//         <path d="M 38 85 L 45 78" stroke="#808080" strokeWidth="2" strokeLinecap="round" />
//         <path d="M 5 120 L 95 120 L 90 128 L 10 128 Z" fill="#707070" stroke="#4a4a4a" strokeWidth="4" strokeLinejoin="round" />
//         <motion.g variants={armVariants as any} animate={state} style={{ transformOrigin: "100px 90px" }}>
//           <path d="M 85 95 Q 65 95 60 115 L 75 118 Q 80 105 95 105 Z" fill="#3b5998" stroke="#1e2d4d" strokeWidth="4" strokeLinejoin="round" />
//           <path d="M 55 113 Q 50 120 62 122 Q 68 118 63 113 Z" fill="#718244" stroke="#2d331b" strokeWidth="3" />
//         </motion.g>
//         <motion.g variants={rightArmVariants as any} animate={state} style={{ transformOrigin: "140px 90px" }}>
//           <path d="M 145 95 Q 125 110 90 115 L 90 122 Q 130 120 155 105 Z" fill="#3b5998" stroke="#1e2d4d" strokeWidth="4" strokeLinejoin="round" />
//           <path d="M 85 112 Q 80 120 92 124 Q 98 118 93 112 Z" fill="#718244" stroke="#2d331b" strokeWidth="3" />
//         </motion.g>
//       </svg>
//     </div>
//   );
// }