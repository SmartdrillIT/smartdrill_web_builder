import ServicesGrid from "../../components/ServicesGrid";
import { Metadata } from 'next';

// 1. SEO: Definir metadatos para mejorar el posicionamiento en buscadores
export const metadata: Metadata = {
  title: 'Servicios de Reparación | Nombre de tu Negocio',
  description: 'Reparación integral para celulares y computadoras. Atención rápida y garantía técnica especializada.',
};

export default function Servicios() {
  return (
    <main className="min-h-screen font-sans antialiased">
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <header className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            Nuestros Servicios
          </h1>
          
          <div className="h-1 w-20 bg-blue-600 rounded-full" />
          
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            Ofrecemos soluciones técnicas de alta calidad. Especialistas en 
            <span className="font-medium text-zinc-900 dark:text-zinc-200"> reparación integral </span> 
            para celulares y computadoras con entrega inmediata y garantía por escrito.
          </p>
        </header>
      </section>

      <section className="pb-24">
        <ServicesGrid />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6 text-center">Servicios específicos</h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-center mb-12 max-w-2xl mx-auto">Soluciones concretas para problemas frecuentes en smartphones.</p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            title="Quitar cuentas Google"
            desc="Eliminación segura de bloqueo de cuenta en cualquier modelo."
            img="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop"
          />
          <ServiceCard
            title="Secado por humedad"
            desc="Tratamiento de placas y conectores tras contacto con líquidos."
            img="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop"
          />
          <ServiceCard
            title="Reparación de cualquier modelo"
            desc="Diagnóstico y reparación de hardware y software multimarcas."
            img="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop"
          />
          <ServiceCard
            title="Quitar PayJoy"
            desc="Retiro de restricciones financieras vinculadas al dispositivo."
            img="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=800&auto=format&fit=crop"
          />
          <ServiceCard
            title="Quitar Happy Cell"
            desc="Eliminación de bloqueo y gestor externo para recuperar funciones."
            img="https://images.unsplash.com/photo-1554866585-cd948c2c1efe?q=80&w=800&auto=format&fit=crop"
          />
          <ServiceCard
            title="Eliminación de virus"
            desc="Limpieza de malware y optimización del rendimiento general."
            img="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=800&auto=format&fit=crop"
          />
        </div>
      </section>
    </main>
  );
}

function ServiceCard({ title, desc, img }: { title: string; desc: string; img: string }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-black/10 bg-white/70 shadow-sm transition-all hover:shadow-lg dark:border-white/10 dark:bg-zinc-900/50">
      <div className="relative h-40 w-full overflow-hidden">
        <img src={img} alt={title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{title}</h3>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{desc}</p>
        <div className="mt-4 flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-600"></span>
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Servicio certificado</span>
        </div>
      </div>
    </div>
  );
}
