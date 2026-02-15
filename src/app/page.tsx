import PhoneShowcase from "../components/PhoneShowcase";
import ServicesGrid from "../components/ServicesGrid";
import { MessageCircle, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <main className="font-sans min-h-screen bg-background text-foreground selection:bg-emerald-500/30">
      
      {/* --- ESTILOS PARA LA ANIMACIÓN (SCROLL INFINITO) --- */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>

      {/* --- BOTÓN FLOTANTE WHATSAPP --- */}
      <a href="https://wa.me/+5930987980898" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 group">
        <div className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-20 group-hover:opacity-30" />
        <div className="relative bg-emerald-600 text-white p-3.5 rounded-full shadow-lg hover:bg-emerald-500 transition-all hover:scale-105 hover:shadow-emerald-500/30 flex items-center gap-3 overflow-hidden">
            <MessageCircle className="w-7 h-7" />
            <span className="max-w-0 opacity-0 group-hover:max-w-xs group-hover:opacity-100 transition-all duration-500 whitespace-nowrap font-bold text-sm mr-2">
                ¡Consultar ahora!
            </span>
        </div>
      </a>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-10 text-center px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[400px] bg-emerald-500/15 blur-[150px] rounded-full -z-10 pointer-events-none" />

        <div className="mx-auto max-w-4xl flex flex-col items-center">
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
        </div>
      </section>

      {/* --- CARRUSEL DE LOGOS (IMÁGENES) --- */}
      <div className="w-full bg-zinc-50/50 dark:bg-zinc-900/50 border-y border-zinc-200 dark:border-zinc-800 py-8 overflow-hidden relative backdrop-blur-sm mb-10">
        <div className="flex w-[200%] animate-scroll">
            {/* Renderizamos dos veces la lista */}
            {[...Array(2)].map((_, i) => (
                <div key={i} className="flex justify-around w-full items-center px-4">
                    {[
                      /* CAMBIA ESTAS RUTAS POR LAS DE TUS IMÁGENES REALES EN LA CARPETA PUBLIC/LOGOS */
                      { name: 'Apple', src: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
                      { name: 'Samsung', src: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Samsung_wordmark.svg' },
                      { name: 'Xiaomi', src: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg' },
                      { name: 'Huawei', src: '/marcas/huawei.jpg' },
                      { name: 'Motorola', src: '/marcas/MOTOROLA.png' },
                      { name: 'Sony', src: '/marcas/SONY.png' },
                      { name: 'LG', src: '/marcas/ONEPLUS.png' },
                      { name: 'Nokia', src: '/marcas/NOKIA.png' },
                    ].map((brand) => (
                        /* Contenedor de la imagen */
                        <div key={brand.name} className="relative w-100 h-10 flex items-center justify-center mx-3">
                            <img 
                                src={brand.src} 
                                alt={brand.name} 
                                className="max-h-20 w-auto object-contain opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-default"
                            />
                        </div>
                    ))}
                </div>
            ))}
        </div>
        {/* Difuminado a los lados */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
      </div>

      {/* --- SHOWCASE 3D --- */}
      <PhoneShowcase />

      {/* --- SECCIÓN DE SERVICIOS Y CONTENIDO --- */}
      <div className="relative z-20 bg-zinc-50 dark:bg-zinc-950 mt-[-1px]">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/20 to-transparent" />
        
        <div className="py-28 px-6">
            <div className="max-w-6xl mx-auto">
                <ServicesGrid />
            </div>
        </div>
        
      </div>
    </main>
  );
}