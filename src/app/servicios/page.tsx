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
            <span className="font-medium text-zinc-900 dark:text-zinc-200"> reparación </span> 
            para celulares y computadoras con entrega inmediata y garantía.
          </p>
        </header>
      </section>

      {/* <section className="pb-24">
        <ServicesGrid />
      </section> */}

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6 text-center">Servicios específicos</h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-center mb-12 max-w-2xl mx-auto">Soluciones concretas para problemas frecuentes en smartphones.</p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            title="Google"
            desc="Si te olvidaste tu cuenta Google, te ayudamos."
            img="https://img2.elyerromenu.com/images/serviciotmc-dtd/eliminar-cuenta-google-frp-en-dispositivos-modernos/img.webp"
          />
          <ServiceCard
            title="Mantenimiento"
            desc="Tratamiento de placas y conectores tras contacto con líquidos."
            img="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop"
          />
          <ServiceCard
            title="Reparación de Computadoras"
            desc="Diagnóstico, reparación de hardware y software en multimarcas: Dell, Lenovo, HP, Acer, etc."
            img="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop"
          />
          <ServiceCard
            title="Cambio de pin de carga"
            desc="Cambio de pin de carga, placas de carga para dispositivos Android y iOS, de todos los modelos."
            img="https://s.alicdn.com/@sc04/kf/Hfe9a62547f354e7cb713cdc84f6c2b9cR/251097027/Hfe9a62547f354e7cb713cdc84f6c2b9cR.jpg"
          />
          <ServiceCard
            title="Cambio de baterías"
            desc="Cambio de baterías para dispositivos Android y iOS, de todos los modelos."
            img="https://s.alicdn.com/@sc02/kf/HTB1LzGmXPLuK1Rjy0Fhq6xpdFXa1/231480107/HTB1LzGmXPLuK1Rjy0Fhq6xpdFXa1.jpg"
          />
          <ServiceCard
            title="Eliminación de virus"
            desc="Limpieza de malware y optimización del rendimiento general."
            img="https://enhacke.com/franquias/2/7243025/editor-html/12818384.jpg"
          />
          <ServiceCard
            title="Camaras"
            desc="Cambio de cámaras y vidrios para dispositivos Android y iOS, de todos los modelos."
            img="https://img.freepik.com/fotos-premium/ranura-camara-celular-desarmada_663363-439.jpg"
          />
          <ServiceCard
            title="Display, pantalla, modulo LCD"
            desc="Cambio de display de las diferentes calidades: TFT, INCELL, OLED, AMOLED, ORIGINAL, con o sin marco, para dispositivos Android y iOS, de todos los modelos."
            img="/Display.jpg"
          />
          <ServiceCard
            title="Micro soldadura"
            desc="Cambios de FPC, ICE o CRISTAL, Condensadores, Filtros de señal, Aplificadores de señal, ICE de carga."
            img="https://i0.wp.com/www.rapidmovil.es/wp-content/uploads/2020/12/motherboard_banner1-e1608386959676.jpg?fit=768%2C320&ssl=1"
          />
          <ServiceCard
            title="Altavoz - Parlante - Microfono - Antenas SIGNAL"
            desc="Cambio para todas las marcas y modelos de dispositivos Android y iOS."
            img="/ParlanteMicrofono.png"
          />
          <ServiceCard
            title="Venta de Chips"
            desc="Chips de Claro, Movistar, Tuenti."
            img="/Chips.png"
          />
          <ServiceCard
            title="Accesorios"
            desc="Venta de cargadores, micas, cables, adaptadores, etc, en las diferentes marcas y modelos de dispositivos Android y iOS."
            img="/Accesorios.png"
          />
          <ServiceCard
            title="Reballing"
            desc="Soldadura de componentes (CPU, memoria, IC de carga) en la placa base, de todos los modelos."
            img="https://i.ytimg.com/vi/CTm72Ey09To/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGFUgXChlMA8=&rs=AOn4CLC6Y0D0Ja16DXr-3yCpLKdFTNreqA"
          />
          {/* <ServiceCard
            title="."
            desc="."
            img="."
          />
          <ServiceCard
            title=""
            desc=""
            img=""
          /> */}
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
        {/* <div className="mt-4 flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-600"></span>
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Servicio certificado</span>
        </div> */}
      </div>
    </div>
  );
}
