import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Menos bytes en la respuesta HTML.
  compress: true,
  poweredByHeader: false,

  experimental: {
    // Elimina la solicitud CSS que bloquea el renderizado inicial.
    inlineCss: true,
  },

  images: {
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

  // Cabeceras de seguridad recomendadas por Lighthouse/OWASP.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
