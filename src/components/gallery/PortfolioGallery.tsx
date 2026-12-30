"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import ProjectDetail from "./ProjectDetail";
import type { GalleryProject } from "./projects";

const PITCH_FACTOR = 1.16;
const PERSPECTIVE = 1400;
const NUDGE_DURATION = 700;
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface Geometry {
  vw: number;
  cardW: number;
  cardH: number;
  pitch: number;
  total: number;
}

interface Slot {
  index: number;
  project: GalleryProject;
  canonical: boolean;
}

interface Nudge {
  start: number;
  from: number;
  delta: number;
  dur: number;
}

export default function PortfolioGallery({
  projects,
}: {
  projects: GalleryProject[];
}) {
  const { t } = useLanguage();
  const copy = t("gallery");
  const count = projects.length;

  const viewportRef = useRef<HTMLDivElement>(null);
  const sizerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef(new Map<number, HTMLButtonElement>());
  const offsetRef = useRef(0);
  const nudgeRef = useRef<Nudge | null>(null);
  const controlsRef = useRef<{ nudge: () => void } | null>(null);
  const pausedRef = useRef(false);

  const [geo, setGeo] = useState<Geometry | null>(null);
  const [selected, setSelected] = useState<{
    project: GalleryProject;
    index: number;
  } | null>(null);
  const [mounted, setMounted] = useState(false);

  // El detalle se monta en un portal solo después de montar en el cliente.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  // Mide la tarjeta (definida en CSS con variables) y el ancho del viewport.
  useEffect(() => {
    const viewport = viewportRef.current;
    const sizer = sizerRef.current;
    if (!viewport || !sizer) return;

    const measure = () => {
      const vw = viewport.clientWidth;
      const rect = sizer.getBoundingClientRect();
      const cardW = rect.width;
      const cardH = rect.height;
      if (!vw || !cardW) return;
      const pitch = cardW * PITCH_FACTOR;
      const total = pitch * Math.max(count, 1);
      setGeo((prev) => {
        if (
          prev &&
          Math.abs(prev.vw - vw) < 0.5 &&
          Math.abs(prev.cardW - cardW) < 0.5 &&
          Math.abs(prev.cardH - cardH) < 0.5
        ) {
          return prev;
        }
        return { vw, cardW, cardH, pitch, total };
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(sizer);
    return () => ro.disconnect();
  }, [count]);

  const slots = useMemo<Slot[]>(() => {
    if (!geo || count === 0) return [];
    const reach = Math.ceil((geo.vw / 2 + geo.cardW / 2) / geo.pitch) + 1;
    const list: Slot[] = [];
    for (let i = count - reach; i <= 2 * count + reach; i += 1) {
      const idx = ((i % count) + count) % count;
      list.push({
        index: i,
        project: projects[idx],
        canonical: i >= count && i < 2 * count,
      });
    }
    return list;
  }, [geo, projects, count]);

  // Arco cóncavo: al centro la tarjeta es más pequeña y lejana; hacia los
  // bordes crece, se acerca, se inclina hacia adentro (rotateY) y se desvanece.
  const applySlotTransform = useCallback(
    (el: HTMLElement, slotIndex: number, g: Geometry, offset: number) => {
      const x = g.vw / 2 + (slotIndex - count) * g.pitch - offset;
      const dx = x - g.vw / 2;
      const half = g.vw / 2 || 1;
      const k = Math.min(Math.abs(dx) / half, 1.15);
      const kk = Math.min(k, 1);
      const curve = Math.pow(kk, 1.7);
      const scale = 0.86 + 0.2 * curve;
      const z = -70 + 120 * curve;
      const rotY = -Math.sign(dx) * 26 * Math.pow(kk, 1.1);
      const opacity = k > 1.02 ? Math.max(0, 1 - (k - 1.02) / 0.12) : 1;

      el.style.transform = `translate3d(${(x - g.cardW / 2).toFixed(2)}px, -50%, ${z.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(100 - k * 40));
    },
    [count]
  );

  // Recoge los nodos de las tarjetas y aplica su transform inicial antes del primer pintado.
  useIsomorphicLayoutEffect(() => {
    const root = viewportRef.current;
    cardRefs.current.clear();
    if (!root || !geo || count === 0) return;

    root.querySelectorAll<HTMLButtonElement>("[data-slot]").forEach((el) => {
      const slotIndex = Number(el.dataset.slot);
      if (!Number.isNaN(slotIndex)) cardRefs.current.set(slotIndex, el);
    });

    for (const slot of slots) {
      const el = cardRefs.current.get(slot.index);
      if (el) applySlotTransform(el, slot.index, geo, offsetRef.current);
    }
  }, [geo, slots, count, applySlotTransform]);

  // Movimiento continuo infinito hacia la izquierda + empuje animado del botón →.
  useEffect(() => {
    if (!geo || count === 0) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = reduced ? 0 : Math.max(32, Math.min(54, geo.vw * 0.032));

    controlsRef.current = {
      nudge: () => {
        if (nudgeRef.current) return;
        nudgeRef.current = {
          start: performance.now(),
          from: offsetRef.current,
          delta: geo.pitch,
          dur: NUDGE_DURATION,
        };
      },
    };

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - last, 48);
      last = now;
      let offset = offsetRef.current;
      const nudge = nudgeRef.current;

      if (nudge) {
        const progress = Math.min((now - nudge.start) / nudge.dur, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        offset = nudge.from + nudge.delta * eased;
        if (progress >= 1) nudgeRef.current = null;
      } else if (!pausedRef.current && speed > 0) {
        offset += speed * (dt / 1000);
      }

      offset = ((offset % geo.total) + geo.total) % geo.total;
      offsetRef.current = offset;

      for (const slot of slots) {
        const el = cardRefs.current.get(slot.index);
        if (el) applySlotTransform(el, slot.index, geo, offset);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      controlsRef.current = null;
    };
  }, [geo, slots, count, applySlotTransform]);

  useEffect(() => {
    pausedRef.current = selected !== null;
  }, [selected]);

  // Bloquea el scroll del fondo y cierra con Escape mientras el detalle está abierto.
  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  const openProject = useCallback((project: GalleryProject, index: number) => {
    setSelected({ project, index });
  }, []);

  const closeProject = useCallback(() => {
    // El overlay se desvanece y deja ver el carrusel detrás (fade-in suave).
    setSelected(null);
  }, []);

  if (count === 0) return null;

  return (
    <>
      <div className="relative flex min-h-svh flex-col">
        {/* Título y subtítulo centrados */}
        <div className="relative z-10 px-6 pt-[104px] text-center md:pt-[124px]">
          <h2
            id="gallery-title"
            className="mx-auto max-w-4xl text-[clamp(2.1rem,5.4vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.045em] text-zinc-900"
          >
            {copy.titleA}{" "}
            <span className="font-serif font-normal italic">{copy.titleB}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-relaxed text-zinc-600 md:mt-5 md:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* Carrusel 3D en arco cóncavo */}
        <div className="relative flex flex-1 items-center py-4 md:py-6">
          <div
            ref={viewportRef}
            role="region"
            aria-roledescription="carrusel"
            aria-label={copy.ariaLabel}
            className="relative w-full touch-pan-y select-none overflow-hidden [--card-w:clamp(190px,50vw,280px)] [--card-h:calc(var(--card-w)*1.38)] [--stage-pad:64px] md:[--stage-pad:96px]"
            style={{ height: "calc(var(--card-h) + var(--stage-pad))" }}
          >
            {/* Medidor invisible: mismas dimensiones CSS que las tarjetas */}
            <div
              ref={sizerRef}
              aria-hidden="true"
              className="pointer-events-none invisible absolute left-0 top-0"
              style={{ width: "var(--card-w)", height: "var(--card-h)" }}
            />

            {/* Capa enmascarada: desvanece las tarjetas en los bordes laterales */}
            <div
              className="absolute inset-0"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, #000 15%, #000 85%, transparent 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, #000 15%, #000 85%, transparent 100%)",
              }}
            >
              <div
                className="relative h-full w-full"
                style={{
                  perspective: `${PERSPECTIVE}px`,
                  perspectiveOrigin: "50% 50%",
                }}
              >
                {geo &&
                  slots.map((slot) => {
                    const { project } = slot;
                    const projectIndex =
                      ((slot.index % count) + count) % count;
                    return (
                      <button
                        key={slot.index}
                        type="button"
                        data-slot={slot.index}
                        tabIndex={slot.canonical ? 0 : -1}
                        aria-hidden={!slot.canonical}
                        aria-label={
                          slot.canonical
                            ? `${copy.openProject}: ${project.title} — ${project.client}`
                            : undefined
                        }
                        onClick={() => openProject(project, projectIndex)}
                        className="group absolute left-0 top-1/2 block cursor-pointer overflow-hidden rounded-2xl bg-zinc-300 text-left shadow-[0_24px_50px_-24px_rgba(15,23,42,0.45)] outline-none will-change-transform focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
                        style={{
                          width: geo.cardW,
                          height: geo.cardH,
                        }}
                      >
                        <Image
                          src={project.src}
                          alt={
                            slot.canonical
                              ? `${project.title} — ${project.client}`
                              : ""
                          }
                          fill
                          loading="lazy"
                          draggable={false}
                          sizes="(max-width: 768px) 50vw, 280px"
                          className="pointer-events-none select-none object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                        />

                        {/* Degradado + nombre/cliente en la esquina al hacer hover */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-3.5 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 md:p-4">
                          <p className="text-[0.56rem] font-semibold uppercase tracking-[0.2em] text-white/70">
                            {project.client}
                          </p>
                          <p className="mt-0.5 text-[0.85rem] font-bold leading-tight tracking-tight text-white md:text-base">
                            {project.title}
                          </p>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* Botón circular oscuro con flecha → en el borde derecho */}
          <button
            type="button"
            onClick={() => controlsRef.current?.nudge()}
            aria-label={copy.next}
            className="absolute right-3 top-1/2 z-30 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-[#0F172A] text-white shadow-[0_16px_36px_-14px_rgba(15,23,42,0.6)] transition-transform duration-300 hover:scale-105 active:scale-95 sm:right-5 md:right-8 md:h-14 md:w-14"
          >
            <ArrowRight className="h-5 w-5 md:h-[22px] md:w-[22px]" strokeWidth={2.1} />
          </button>
        </div>

        {/* Dos botones píldora centrados abajo */}
        <div className="relative z-10 flex flex-col flex-wrap items-center justify-center gap-3 px-6 pb-[112px] sm:flex-row">
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_36px_-18px_rgba(0,0,0,0.6)] transition-all duration-300 hover:scale-[1.03] hover:bg-black active:scale-95 md:px-7 md:py-3.5"
          >
            {copy.primaryCta}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/servicios"
            className="inline-flex items-center rounded-full border border-zinc-900/25 bg-transparent px-6 py-3 text-sm font-semibold text-zinc-900 transition-all duration-300 hover:border-zinc-900/60 hover:bg-black/[0.04] active:scale-95 md:px-7 md:py-3.5"
          >
            {copy.secondaryCta}
          </Link>
        </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <ProjectDetail
                key="project-detail"
                project={selected.project}
                index={selected.index}
                total={count}
                onClose={closeProject}
                copy={copy}
              />
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
