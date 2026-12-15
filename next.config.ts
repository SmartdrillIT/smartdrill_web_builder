import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exportación estática: genera la carpeta `out` (Cloudflare Pages, etc.).
  output: "export",

  // Menos bytes en la respuesta HTML.
  compress: true,
  poweredByHeader: false,

  experimental: {
    // Elimina la solicitud CSS que bloquea el renderizado inicial.
    inlineCss: true,
  },

  images: {
    // Requerido por `output: "export"`: no hay servidor de optimización.
    unoptimized: true,
    // Sirve AVIF/WebP automáticamente (requiere `sharp`, ya instalado).
    formats: ["image/avif", "image/webp"],
    // Cachea los derivados optimizados 31 días.
    minimumCacheTTL: 2678400,
    // Dominios externos usados por la sección de Servicios.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "s.alicdn.com" },
      { protocol: "https", hostname: "i0.wp.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "img2.elyerromenu.com" },
    ],
  },
};

// Nota: `headers()` no está soportado con `output: "export"`.
// Las cabeceras de seguridad se sirven desde `public/_headers`
// (Cloudflare Pages las aplica en el borde).

export default nextConfig;
