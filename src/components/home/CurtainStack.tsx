"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Contenedor del efecto "Sticky Curtain Reveal": apila las secciones
 * (position: sticky) para que cada una suba y cubra a la anterior.
 *
 * Las secciones más altas que el viewport se anclan por su borde inferior
 * (top negativo) para que el contenido de abajo nunca quede cortado en
 * móvil/tablet antes de que la siguiente sección las cubra.
 */
export default function CurtainStack({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const sections = Array.from(
      root.querySelectorAll<HTMLElement>("[data-curtain]")
    );
    if (sections.length === 0) return;

    const sync = () => {
      const viewport = window.innerHeight;
      for (const section of sections) {
        const height = section.offsetHeight;
        section.style.top = `${Math.min(0, Math.round(viewport - height))}px`;
      }
    };

    sync();
    const observer = new ResizeObserver(sync);
    for (const section of sections) observer.observe(section);
    window.addEventListener("resize", sync);
    const raf = requestAnimationFrame(sync);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative w-full max-w-full overflow-x-clip">
      {children}
    </div>
  );
}
