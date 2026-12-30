"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { GalleryProject } from "./projects";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ProjectDetailProps {
  project: GalleryProject;
  index: number;
  total: number;
  onClose: () => void;
  copy: { back: string; of: string };
}

export default function ProjectDetail({
  project,
  index,
  total,
  onClose,
  copy,
}: ProjectDetailProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[150] flex bg-[#ECEBE6] p-2 sm:p-3 md:p-6 lg:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32, ease: "easeOut" }}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — ${project.client}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className="relative flex-1 overflow-hidden rounded-[26px] bg-zinc-900 shadow-[0_50px_120px_-50px_rgba(0,0,0,0.65)] md:rounded-[42px]"
        initial={{ opacity: 0, scale: 0.96, y: 22 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.975, y: 12 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
      >
        {/* Relleno ambiental: la misma foto desenfocada llena el panel */}
        <Image
          src={project.src}
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          draggable={false}
          className="pointer-events-none scale-110 select-none object-cover opacity-60 blur-2xl"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-zinc-950/30 via-zinc-950/5 to-zinc-950/70" />

        {/* Fotografía completa, sin recortes */}
        <Image
          src={project.src}
          alt={`${project.title} — ${project.client}`}
          fill
          priority
          sizes="100vw"
          draggable={false}
          className="select-none object-contain p-3 sm:p-5 md:p-9 lg:p-12"
        />

        {/* Nombre del proyecto y cliente */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 sm:p-7 md:p-10">
          <div>
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-white/70 md:text-[0.7rem]">
              {project.client}
            </p>
            <h3 className="mt-1 text-2xl font-bold leading-[0.98] tracking-[-0.03em] text-white sm:text-3xl md:text-5xl">
              {project.title}
            </h3>
          </div>
          <span className="font-tech hidden shrink-0 pb-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/70 sm:block">
            {String(index + 1).padStart(2, "0")} {copy.of} {String(total).padStart(2, "0")}
          </span>
        </div>
      </motion.div>

      {/* Botón lateral para volver al carrusel */}
      <motion.button
        type="button"
        onClick={onClose}
        aria-label={copy.back}
        autoFocus
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -8 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="group absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-[#0F172A] text-white shadow-[0_16px_36px_-12px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:scale-105 active:scale-95 sm:left-4 sm:h-12 sm:w-12 md:left-7 md:h-16 md:w-16"
      >
        <ArrowLeft
          className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5 md:h-6 md:w-6"
          strokeWidth={2.1}
        />
      </motion.button>
    </motion.div>
  );
}
