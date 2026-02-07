import PhoneShowcase from "../components/PhoneShowcase";
import ServicesGrid from "../components/ServicesGrid";

export default function Home() {
  return (
    <main className="font-sans bg-black"> {/* Fondo oscuro para que luzca mejor el 3D */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 pt-28 mb-[-100vh]"> {/* Margen negativo para que el celular entre antes */}
          <h1 className="text-center text-5xl font-semibold tracking-tight sm:text-6xl text-white">
            Servicio Técnico moderno
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-zinc-400">
            Reparación de celulares de cualquier marca, computadoras, cambio de pin de carga y
            gestión de cuentas Google.
          </p>
        </div>
        
        {/* Este componente ahora tiene el control del scroll largo */}
        <PhoneShowcase />
      </section>

      <div className="relative z-10 bg-zinc-950">
        <ServicesGrid />
        
        <section className="mx-auto max-w-6xl px-6 pb-24 mt-20">
          <div className="grid gap-8 rounded-2xl border border-white/10 bg-black/40 p-8 sm:grid-cols-2">
            <div>
              <h3 className="text-2xl font-semibold text-white">Calidad y confianza</h3>
              <p className="mt-3 text-zinc-400">
                Utilizamos repuestos de calidad y ofrecemos garantía en cada reparación.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white">Atención rápida</h3>
              <p className="mt-3 text-zinc-400">
                Diagnóstico rápido y transparencia en precios.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}