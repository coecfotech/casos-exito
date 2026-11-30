import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ─── Colores CFO Tech ───────────────────────────────────────────
      colors: {
        // Primarios
        navy: "#1B2A3B",
        "blue-primary": "#0389FE",
        "green-cfo": "#58A333",
        "purple-hero": "#6B3FA0",
        "footer-bg": "#283339",    // gris oscuro Main Brandbook (footer superior e inferior)
        "gray-dark": "#283339",    // gris oscuro Main Brandbook (texto destacado, listas artículo)

        // Casos de éxito (Figma: Color/*)
        "navy-brand": "#13056D",     // Primary 02
        "chip-green": "#DEEDD6",     // chip industria
        "chip-blue": "#4FADFF",      // chip filtro (borde/texto)
        "blue-light": "#B4DCFF",
        "blue-soft": "#E6F4FF",
        "grey-10": "#EAEBEC",
        "grey-20": "#D4D6D7",
        "grey-30": "#BFC2C4",
        "lilac-bg": "#E8E6F1",

        // Backgrounds
        "bg-default": "#F5F5F5",
        "bg-subscribe": "#DCE9F5",
        "bg-subscribe-accent": "#D6EFC7",

        // Texto
        "text-primary": "#1B2A3B",
        "text-body": "#4A4A4A",
        "text-muted": "#6B7280",
        "text-link": "#0389FE",

        // Tags por categoría — colores del Brandbook CFO Tech
        tag: {
          ia: {
            bg: "#EFF6EB",   // 10% verde oscuro Brandbook
            text: "#58A333", // verde oscuro Main Brandbook
            border: "#CDE4C2", // 30% verde oscuro Brandbook
          },
          ai: {
            bg: "#E6F4FF",   // 10% azul claro Brandbook
            text: "#0389FE", // azul claro Main Brandbook
            border: "#B4DCFF", // 30% azul claro Brandbook
          },
          novedades: {
            bg: "#FFF3E0",
            text: "#E65100",
            border: "#FFCC02",
          },
          tecnologia: {
            bg: "#EFF6EB",   // 10% verde oscuro Brandbook
            text: "#58A333", // verde oscuro Main Brandbook
            border: "#CDE4C2", // 30% verde oscuro Brandbook
          },
        },
      },

      // ─── Tipografía ─────────────────────────────────────────────────
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
      },
      fontSize: {
        // Escala del blog
        "hero-title": ["2.25rem", { lineHeight: "1.2", fontWeight: "700" }],   // 36px - Slider título
        "section-h2": ["2rem", { lineHeight: "1.25", fontWeight: "700" }],     // 32px - H2 secciones
        "post-h1": ["2.5rem", { lineHeight: "1.2", fontWeight: "700" }],       // 40px - Título post interno
        "card-h3": ["1.125rem", { lineHeight: "1.4", fontWeight: "700" }],     // 18px - Cards
        "sidebar-h3": ["1rem", { lineHeight: "1.5", fontWeight: "700" }],      // 16px - Sidebar
        "body-sm": ["0.875rem", { lineHeight: "1.6" }],                        // 14px - Excerpts
        "body-article": ["1rem", { lineHeight: "1.75" }],                      // 16px - Cuerpo artículo
        "meta": ["0.75rem", { lineHeight: "1.5" }],                            // 12px - Fechas/meta
        "nav": ["0.875rem", { lineHeight: "1", fontWeight: "500" }],           // 14px - Nav
        "footer-heading": ["1rem", { lineHeight: "1", fontWeight: "700" }],    // 16px - Footer cols
        "footer-link": ["0.8125rem", { lineHeight: "2" }],                     // 13px - Footer links
      },

      // ─── Espaciado ──────────────────────────────────────────────────
      spacing: {
        "section-y": "4rem",       // 64px - padding vertical secciones
        "section-y-lg": "5rem",    // 80px - suscripción y hero
        "card-gap": "1.5rem",      // 24px - gap entre cards
        "content-gap": "3rem",     // 48px - gap sidebar/contenido
      },

      // ─── Contenedor ─────────────────────────────────────────────────
      maxWidth: {
        container: "1200px",
      },

      // ─── Border Radius ──────────────────────────────────────────────
      borderRadius: {
        tag: "100px",       // Pills de categoría
        input: "4px",       // Inputs y botón enviar
        "btn-cta": "6px",   // Botón "Hablemos de tu proyecto"
        hero: "12px",       // Panel imagen del slider
        "share-btn": "8px", // Botón compartir en sidebar
        "post-img": "8px",  // Imágenes en artículo
      },

      // ─── Box Shadow ─────────────────────────────────────────────────
      boxShadow: {
        card: "0 2px 8px rgba(0, 0, 0, 0.08)",
        "card-hover": "0 4px 16px rgba(3, 137, 254, 0.12)",
        input: "0 0 0 3px rgba(3, 137, 254, 0.15)",
      },

      // ─── Altura del navbar ──────────────────────────────────────────
      height: {
        navbar: "72px",
      },

      // ─── Animación del slider ───────────────────────────────────────
      transitionDuration: {
        slider: "500ms", // Transición entre slides
      },

      // ─── Animación marquee (carrusel logos clientes) ─────────────────
      animation: {
        marquee: "marquee 35s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },

      // ─── Aspect ratios ──────────────────────────────────────────────
      aspectRatio: {
        "card-img": "16 / 9",
        "hero-img": "3 / 2",
      },
    },
  },
  plugins: [],
};

export default config;
