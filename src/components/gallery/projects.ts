export interface GalleryProject {
  id: string;
  src: string;
  title: string;
  client: string;
}

// Array configurable: agrega, quita o reordena proyectos del carrusel.
export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: "diagnostico",
    src: "/images/gallery/tecnica.webp",
    title: "Diagnóstico en el taller",
    client: "Smart Drill · Laboratorio",
  },
  {
    id: "microscopio",
    src: "/images/gallery/microscopio.webp",
    title: "Bajo el microscopio",
    client: "Microsoldadura",
  },
  {
    id: "placa",
    src: "/images/gallery/placa.webp",
    title: "Placa base en revisión",
    client: "Diagnóstico avanzado",
  },
  {
    id: "microsoldadura",
    src: "/images/gallery/microsoldadura.webp",
    title: "Precisión manual",
    client: "Reparación",
  },
  {
    id: "inspeccion",
    src: "/images/gallery/inspeccion.webp",
    title: "Inspección final",
    client: "Control de calidad",
  },
  {
    id: "tecnico-taller",
    src: "/images/gallery/tecnico-taller.webp",
    title: "Trabajo en el taller",
    client: "Smart Drill · Laboratorio",
  },
  {
    id: "microsoldadura-manos",
    src: "/images/gallery/microsoldadura-manos.webp",
    title: "Soldadura bajo el microscopio",
    client: "Microsoldadura",
  },
];
