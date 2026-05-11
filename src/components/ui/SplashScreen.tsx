// // src/components/ui/SplashScreen.tsx
// "use client";
// import { motion } from "framer-motion";
// import { useEffect } from "react";
// import Image from "next/image";

// interface SplashScreenProps {
//   finishLoading: () => void;
// }

// const SplashScreen = ({ finishLoading }: SplashScreenProps) => {
//   useEffect(() => {
//     const timeout = setTimeout(() => finishLoading(), 3000);
//     return () => clearTimeout(timeout);
//   }, [finishLoading]);

//   return (
//     <motion.div
//       initial={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.8, ease: "easeInOut" }}
//       className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-[#050505]"
//     >
//       <div className="relative flex items-center justify-center">
//         {/* Efecto de resplandor morado tipo Luma */}
//         <motion.div
//           initial={{ scale: 0.5, opacity: 0 }}
//           animate={{ 
//             scale: [1, 1.2, 1], 
//             opacity: [0, 0.5, 0.3] 
//           }}
//           transition={{
//             duration: 2,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute w-64 h-64 bg-purple-600 rounded-full blur-[80px]"
//         />

//         {/* Tu Logo */}
//         <motion.div
//           initial={{ scale: 0.8, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 1, ease: "easeOut" }}
//           className="relative z-10"
//         >
//           <Image 
//             src="/logosmartdrillV2.png" 
//             alt="Smart Drill Logo" 
//             width={200} 
//             height={200}
//             priority
//           />
//         </motion.div>
//       </div>
//     </motion.div>
//   );
// };

// export default SplashScreen;