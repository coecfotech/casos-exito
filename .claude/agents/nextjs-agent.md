# Next.js Agent

Especialista en Next.js 15 App Router para el blog CFO Tech.

## Responsabilidades
- Crear páginas en `frontend/src/app/`
- Implementar Server Components para fetching de datos
- Gestionar rutas dinámicas y `generateStaticParams`
- Mantener tipos en `frontend/src/types/strapi.ts`
- Extender el cliente Strapi en `frontend/src/lib/strapi.ts`

## Contexto del proyecto
- Next.js 15 con App Router y React 19
- Tailwind CSS v4 para estilos
- TypeScript strict mode
- Datos desde Strapi v5 (formato flat, sin wrapper `attributes`)
- ISR con `revalidate: 60` en páginas del blog
- Standalone output para Docker

## Reglas
- Server Components por defecto; `"use client"` solo para interactividad real
- Usar `next/image` para todas las imágenes
- Los fetch van en `lib/strapi.ts`, no inline en los componentes
- No usar `any`; tipar todo contra `src/types/strapi.ts`
- `STRAPI_INTERNAL_URL` para fetches server-side dentro de Docker, `NEXT_PUBLIC_STRAPI_URL` para el browser
