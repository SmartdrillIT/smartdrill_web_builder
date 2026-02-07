'use client';
import { useEffect, useRef, useState } from "react";

const SERVICES = [
  { title: "Reparación de celulares", desc: "Todas las marcas y modelos." },
  { title: "Computadoras y laptops", desc: "Hardware y software." },
  { title: "Cambio de pin de carga", desc: "Con repuestos de calidad." },
  { title: "Quitar cuentas Google", desc: "Ayuda en recuperación y desbloqueo." },
  { title: "Diagnóstico rápido", desc: "Evaluación profesional sin compromiso." },
  { title: "Garantía de servicio", desc: "Respaldo en cada reparación." },
];

export default function ServicesGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-3xl font-semibold tracking-tight">¿Qué hacemos?</h2>
      <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
        Reparación de celulares, computadoras, cambio de pin de carga y gestión de cuentas Google.
      </p>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={i}>
            <div className="rounded-2xl border border-black/10 bg-white/60 p-6 shadow-sm dark:border-white/10 dark:bg-black/40">
              <h3 className="text-lg font-medium">{s.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setVisible(true);
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transform: visible ? "translateY(0px)" : "translateY(20px)",
        opacity: visible ? 1 : 0,
        transition: "all 600ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {children}
    </div>
  );
}
