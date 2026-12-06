/** Tipos de la capa de servicios/API. */

export interface Reparacion {
  id?: number | string;
  [key: string]: unknown;
}

export class ApiError extends Error {
  status?: number;
  errors?: Record<string, string[]>;
}

/** Respuesta resumida de PageSpeed Insights (Lighthouse). */
export interface LighthouseAudit {
  url: string;
  strategy: string;
  categories: {
    performance: number;
    accessibility: number;
    "best-practices": number;
    seo: number;
  };
  lighthouseVersion: string;
  fetchTime: string;
}

/** Payload de petición a la ruta /api/lighthouse. */
export interface LighthouseRequest {
  url: string;
  strategy?: "mobile" | "desktop";
}
