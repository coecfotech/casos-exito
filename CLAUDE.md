# CFO Tech — Casos de éxito — CLAUDE.md

> Seguridad: ver `SECURITY.md` (heredado del blog, ver "Pendientes" más abajo). Despliegue: ver `DEPLOY.md`.

## Visión general

Sitio de **casos de éxito** de CFO Tech, hermano del blog (`../blog`). Misma arquitectura headless, pero **con su propio CMS, base de datos e infraestructura**. Se enlaza con la web institucional y con el blog solo por navegación (URLs en el nav/footer).

- **CMS**: Strapi v5 (contenido de los casos)
- **Frontend**: Next.js 15 (App Router) + React 19 + Tailwind v4 + TypeScript
- **Base de datos**: PostgreSQL 16
- **Infraestructura**: Docker Compose en local · Terraform (AWS) para producción
- **Diseño**: Figma, archivo `[WEB] Casos de éxitos` (ver "Fuente de diseño")

Si algo no está claro, el repo de referencia es `../blog` (misma arquitectura). No copiar de ahí `.env*`, `tfstate`, `tfvars` ni `node_modules`.

---

## Estructura

```
casos-exito/
├── CLAUDE.md
├── docker-compose.yml        ← dev local (postgres + strapi + frontend)
├── docker-compose.dev.yml    ← overrides de desarrollo
├── docker-compose.prod.yml   ← producción (sin postgres; usa RDS)
├── .env.example              ← referencia de variables (sin secretos)
├── .github/workflows/deploy.yml   ← CI/CD (OIDC + SSM)
├── terraform/                ← VPC/EC2/RDS/S3 propios (ver "Terraform")
├── cms/                      ← Strapi
│   ├── config/               ← database, server, middlewares (CORS/CSP), plugins (i18n, S3)
│   └── src/api/
│       ├── case-study/       ← content type principal
│       ├── client-logo/      ← logos del carrusel de clientes
│       └── footer-navigation/← navegación/contacto del footer
└── frontend/
    ├── next.config.ts        ← headers de seguridad, CSP, remotePatterns de imágenes
    ├── public/casos/         ← assets descargados de Figma (SVG/PNG/JPG)
    ├── public/clientes/      ← logos de clientes (gris/color)
    └── src/
        ├── app/[lang]/       ← page.tsx (listado) · [slug]/page.tsx (detalle) · layout.tsx
        ├── app/api/revalidate/route.ts   ← revalidación on-demand (webhook de Strapi)
        ├── components/casos/ ← CasesHero, CasesGrid, CaseCard, CaseDetail, ContactBanner, CaseCta, OtherCases, RichText, DashboardMock, SetAlternateHref
        ├── components/layout/← Header, MobileMenu, Footer, LanguageSwitcher
        ├── components/ui/    ← Tag, Button, Deco
        ├── lib/              ← strapi.ts, cases.ts (industrias), dictionary.ts (es/en), mock-cases.ts, locale-context.tsx
        └── types/strapi.ts
```

---

## Comandos

```bash
# Todo el ecosistema (desde la raíz)
docker compose up -d --build
docker compose logs -f
docker compose down            # agregar -v para borrar volúmenes

# Reconstruir solo el frontend (necesario para ver cambios en Docker)
docker compose up -d --build frontend

# Frontend sin Docker
cd frontend && npm install && npm run dev -- -p 3002   # el 3001 lo usa Docker
npx tsc --noEmit && npx eslint src                     # validar antes de commitear
```

### Puertos locales (corren en paralelo al blog)

| Servicio | URL | Nota |
|---|---|---|
| Frontend | http://localhost:3001 | el blog usa 3000 |
| Strapi | http://localhost:1338/admin | el blog usa 1337 |
| Postgres | solo interno | volumen `casos-exito_postgres_data` |

Dentro de Docker los servicios se hablan por nombre (`http://strapi:1337`). Rutas del sitio: `/es`, `/en`, `/es/<slug>`.

---

## Variables de entorno

`.env` (ignorado por git) se arma desde `.env.example`. **Nunca commitear secretos.** Claves principales: `POSTGRES_*`, `STRAPI_APP_KEYS`, `STRAPI_API_TOKEN_SALT`, `STRAPI_ADMIN_JWT_SECRET`, `STRAPI_JWT_SECRET`, `STRAPI_API_TOKEN`, `REVALIDATION_SECRET`, `NEXT_PUBLIC_STRAPI_URL`, `FRONTEND_URL`.

- `NEXT_PUBLIC_STRAPI_URL` en Docker es `http://strapi:1337` para el frontend: las imágenes pasan por el optimizador de `next/image` del lado servidor, el navegador nunca las pide directo.
- El host S3 permitido en la CSP de Strapi se **deriva de `AWS_BUCKET` y `AWS_REGION`** (`cms/config/middlewares.js`); no hay bucket escrito a mano.
- Solo desarrollo: `ALLOW_SELF_FRAMING=1` permite embeber el sitio en un iframe del mismo origen (sirve para probar anchos mobile). En producción siempre rige `X-Frame-Options: DENY`.

---

## Strapi

### Content type `case-study` (Caso de éxito)
Draft & Publish + i18n (`es` por defecto, `en`). Campos:

| Grupo | Campos |
|---|---|
| Identidad | `title`, `slug` (uid), `headline` (H1 de la interna), `summary` (texto de la tarjeta), `clientName`, `clientLogo` |
| Imágenes | `cover` (tarjeta), `heroImage` (interna), `challengeImage`, `approachImage`, `quoteAvatar` |
| Clasificación | `industry` (enum: salud, seguros, banca, agro, medios, real-estate, telecomunicaciones, logistica, tecnologia), `technologies` (JSON array) |
| Aside de la interna | `about`, `headquarters` |
| Cuerpo | `intro`, `quoteText`, `quoteAuthor`, `quoteRole`, `challenge` (blocks), `approach` (blocks), `impact` (JSON array de strings), `ctaTitle` |

Para agregar un campo: schema en `cms/src/api/case-study/content-types/case-study/schema.json` → tipo en `frontend/src/types/strapi.ts` → `populate` en `lib/strapi.ts` → componente.

### Acceso y permisos
- **Este Strapi no tiene instalado el plugin Users & Permissions** (tampoco el del blog). No existe el rol "Public" para configurar.
- Las rutas de `case-study` son públicas por código (`auth: false`). `client-logo` y `footer-navigation` requieren el **token de solo lectura** `frontend-readonly` (`STRAPI_API_TOKEN`).
- Admin local: usuario `admin`, email `admin@cfotech.local`. La contraseña **no se documenta acá**; se rota desde el panel antes de producción.
- El login del panel tiene **rate limit de 5 intentos por minuto** (en memoria). Si se activa, `docker compose restart strapi` lo limpia.
- Revalidación: los lifecycles de `case-study` llaman a `/api/revalidate` del frontend (tag `case-studies`).

### Datos de ejemplo
Mientras Strapi no tenga casos publicados, el frontend muestra `lib/mock-cases.ts` (4 casos con imágenes de Figma). El listado y la interna intentan Strapi primero y caen al mock si falla o está vacío. `footer-navigation` sin contenido devuelve 404 y el footer usa sus valores por defecto.

---

## Frontend

### Convenciones
- **Server Components** por defecto; `"use client"` solo en `CasesGrid`, `OtherCases`, `MobileMenu`, `LanguageSwitcher`, `SetAlternateHref`.
- Imágenes con `next/image`; los SVG decorativos de Figma usan `components/ui/Deco` (`<img>` oculto a lectores de pantalla, conserva su `width/height` propios).
- Textos en `lib/dictionary.ts` (es/en); nombres de industrias en `lib/cases.ts`.
- TypeScript estricto, sin `any`; tipar respuestas de Strapi en `types/strapi.ts`.
- Tailwind v4 con tokens en `frontend/tailwind.config.ts`.
- Mobile-first con un único corte importante: **`lg` (1024 px)** separa mobile/tablet de desktop; el menú hamburguesa se oculta en `md`.
- La curva inferior de la portada de las tarjetas se aplica con `clip-path` en `CaseCard` (las portadas de Strapi vienen sin curva).
- **Combinar clases responsive en conflicto no es seguro** (no hay `tailwind-merge`): si un componente necesita dos tamaños de la misma propiedad, definirlos juntos por variante (ver `ui/Tag.tsx`).

### Tokens de diseño (Brandbook / Figma)
`#58A333` verde (`green-cfo`), `#13056D` azul oscuro (`navy-brand`), `#0389FE` azul claro (`blue-primary`), `#283339` gris oscuro (`gray-dark`, `footer-bg`), grises `#EAEBEC / #D4D6D7 / #BFC2C4` (`grey-10/20/30`), chip verde `#DEEDD6`, chip filtro `#4FADFF`. Radio de card 24 px (contacto) / 16 px (tarjeta). Tipografía Montserrat (400–800).

---

## Fuente de diseño (Figma)

- Archivo `[WEB] Casos de éxitos`, **file key `b38Kaldyjt6oyZOw0ZrbMe`** (no es propio; se accede como colaborador).
- Páginas: Desktop `4:4`, Mobile `2001:1097`.
- Frames desktop: listado `2001:1267`, interna `4060:2168`. Mobile: listado `2377:3633`, interna `4128:3882`. Footer desktop `2266:1845`, footer mobile `2377:3708`, carrusel de clientes mobile `4128:6204`.
- **MCP de Figma**: servidor local `figma` (`claude mcp add --transport http figma https://mcp.figma.com/mcp`, autenticar con `/mcp`). Es la forma más barata en tokens y la más exacta; Chrome queda como plan B.
- Ahorro de tokens: pedir frame por frame con `get_design_context` y `skillNames: resource:figma-design-to-code`. **No** pedir `get_metadata` de páginas enteras (~190k caracteres). El asiento de colaborador puede tener cupo limitado de llamadas.
- Los assets de Figma vencen a los 7 días: descargarlos a `frontend/public/casos/` y nunca referenciar la URL temporal.

---

## Infraestructura (Terraform)

Misma cuenta y región (`us-east-1`) que el blog, pero **VPC, EC2, RDS y S3 propios**:

- `project_name` = `cfo-tech-casos-exito` · VPC `10.43.0.0/16` (el blog usa `10.42`).
- State local propio; recomendado pasar a backend remoto (S3 + DynamoDB) antes de producción, con `key = casos-exito/terraform.tfstate`.
- `terraform.tfvars` se crea desde `terraform.tfvars.example` (nunca commitear). Variables obligatorias: `db_password`, `allowed_ssh_cidr`, `allowed_admin_cidrs`. `github_repo` para el rol OIDC del CI/CD.
- Solo ejecutar `terraform apply` con el plan revisado. Está **validado pero nunca aplicado**.
- CI/CD (`.github/workflows/deploy.yml`): push a `main` → OIDC → SSM al EC2 → `git pull` + `docker compose -f docker-compose.prod.yml up --build`. Requiere el environment `production` con `AWS_DEPLOY_ROLE_ARN`, `EC2_INSTANCE_ID` y la variable `AWS_REGION`.

---

## Decisiones abiertas y pendientes

- **Botón "Ver caso completo"** (franja azul de la interna): hoy apunta a contacto; marketing define la acción.
- **Sede de Chile** en el footer: solo en mobile, tal como está en Figma (el desktop solo tiene Argentina). **Copyright** mobile abreviado.
- **Footer en Strapi**: si se carga `footer-navigation`, agregar el enlace "Casos de éxito" y "Blog" (apuntan a `blog.cfotechlatam.com`); los valores por defecto del código ya los traen.
- **Archivos heredados del blog con textos desactualizados** (mencionan blog/posts): `DEPLOY.md`, `SECURITY.md`, `.claude/agents/*`, `.claude/commands/*`. Revisar antes de usarlos.
- Hero mobile del listado ~25 px más alto que Figma (744 vs 719 px).
- Subir `GA` y `Clarity` (`NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_CLARITY_PROJECT_ID`) cuando existan los IDs de este sitio.
- Dominio y URL de producción de casos de éxito: pendiente (`metadataBase` en `app/layout.tsx` usa `casos.cfotechlatam.com` como supuesto).

## Git
- No commitear: `.env`, `node_modules/`, `.next/`, `cms/.strapi/`, `cms/dist/`, `cms/public/uploads/*`, `terraform/*.tfstate*`, `terraform/*.tfvars`.
- Ramas `feature/`, `fix/`, `chore/`. Commits en inglés con formato `feat: add case study card`.
