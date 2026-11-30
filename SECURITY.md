# Documentación de Seguridad — CFO Tech Blog

Este documento cubre el modelo de amenazas, las mitigaciones aplicadas y los requisitos de seguridad operacional para el stack del CFO Tech Blog (Strapi v5 + Next.js 15 + PostgreSQL + AWS).

---

## Modelo de Amenazas

| Actor | Vector | Riesgo |
|---|---|---|
| Usuario de internet no autenticado | Endpoints de escritura públicos en la API | Creación/eliminación de contenido |
| Usuario de internet no autenticado | Panel de administración expuesto | Fuerza bruta de credenciales |
| Dependencia comprometida | Contexto de build de Docker con secretos | Exfiltración de secretos |
| Infraestructura mal configurada | Security groups abiertos, DB pública | Acceso directo a DB/SSH |
| Error del desarrollador | Commitear `.env` a git | Exposición de secretos en el repositorio |

---

## Mitigaciones Aplicadas

### 1. Autenticación en Rutas de la API de Strapi

**Archivo:** `cms/src/api/post/routes/post.js`

Las rutas GET están marcadas explícitamente con `auth: false` (lectura pública). Las rutas de escritura (`POST`, `PUT`, `DELETE`) **no** tienen `auth: false`, por lo que quedan protegidas por el sistema de Roles y Permisos de Strapi.

**Configuración requerida en el Admin de Strapi:**
1. Ir a **Settings → Roles → Public** — verificar que `post.find` y `post.findOne` estén habilitados; `create`, `update`, `delete` deben estar **deshabilitados**.
2. Ir a **Settings → Roles → Authenticated** — otorgar permisos de escritura solo a roles de confianza.

---

### 2. Endurecimiento de CORS

**Archivo:** `cms/config/middlewares.js`

Se cambió de:
- `headers: '*'` (cualquier header permitido)

A:
- Lista de permitidos explícita: `Content-Type`, `Authorization`, `Origin`, `Accept`, `X-Requested-With`
- Lista de métodos explícita
- `credentials: true` con `maxAge: 3600`

Para producción, agregar la URL pública del frontend en `.env`:
```
FRONTEND_URL=https://tudominio.com
```

---

### 3. Headers de Seguridad HTTP (Next.js)

**Archivo:** `frontend/next.config.ts`

Todas las respuestas ahora incluyen:

| Header | Valor |
|---|---|
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `X-XSS-Protection` | `1; mode=block` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` (solo en prod) |
| `Content-Security-Policy` | Ver archivo para la política completa |

La directiva CSP `frame-ancestors 'none'` también reemplaza a `X-Frame-Options` en navegadores modernos.

**Nota:** Si se usan analytics de terceros, fuentes externas o embeds, actualizar las directivas `script-src` y `connect-src` en `next.config.ts`.

---

### 4. Remote Patterns de Imágenes en Next.js

**Archivo:** `frontend/next.config.ts`

Los patrones HTTP ahora están restringidos únicamente a `NODE_ENV !== 'production'`. En producción, solo se permiten fuentes HTTPS.

Configurar en el `.env` de producción:
```
NEXT_PUBLIC_STRAPI_HOST=cdn.tudominio.com
```

---

### 5. Usuario No-Root en el Contenedor del CMS

**Archivo:** `cms/Dockerfile`

Se agregó un usuario de sistema dedicado `strapi` (UID 1001) y se cambió el runtime del contenedor a ese usuario. Esto limita el radio de impacto en caso de que el proceso Node.js sea comprometido.

---

### 6. Contexto de Build de Docker — `.dockerignore`

**Archivos:** `cms/.dockerignore`, `frontend/.dockerignore`

Ambos servicios ahora excluyen del contexto de build de Docker:
- Archivos `.env` y `.env.*`
- `node_modules/`
- Artefactos de build (`.next/`, `dist/`, `.strapi/`)
- Logs

Esto evita que los secretos queden atrapados en las capas de las imágenes Docker.

---

### 7. Puerto de PostgreSQL No Expuesto en el Compose Base

**Archivos:** `docker-compose.yml`, `docker-compose.dev.yml`

El puerto `5432` ya no se publica al host en el `docker-compose.yml` base. Solo se publica en `docker-compose.dev.yml` para herramientas de desarrollo local (clientes GUI como TablePlus).

En producción, nunca exponer `5432` al host ni a internet.

---

### 8. Terraform — Puerto de Strapi Eliminado de la Internet Pública

**Archivo:** `terraform/security_groups.tf`

Se eliminó la regla de ingress que abría el puerto `1337` a `0.0.0.0/0`. Strapi ahora solo es accesible desde dentro de la VPC.

**Requerido:** Colocar un reverse proxy Nginx o ALB delante de Strapi. El proxy debe:
- Terminar TLS
- Reenviar `/admin` solo desde tráfico interno/VPN
- Reenviar `/api` públicamente (con rate limiting)

---

### 9. Terraform — SSH Restringido a un CIDR Permitido

**Archivos:** `terraform/security_groups.tf`, `terraform/variables.tf`

SSH (puerto 22) ahora está restringido a `var.allowed_ssh_cidr`. Configurar esta variable con la IP de la oficina o VPN.

**Requerido:** Crear `terraform.tfvars` (no commitear a git):
```hcl
allowed_ssh_cidr = "203.0.113.10/32"  # tu IP
```

Como alternativa sin secretos, se puede usar SSM Session Manager en lugar de SSH.

---

### 10. Terraform — Bucket S3 Privado + Encriptado

**Archivo:** `terraform/s3.tf`

Se cambió de:
- `block_public_acls = false`, `acl = "public-read"`, política de bucket pública

A:
- Todo acceso público bloqueado (`block_public_acls = true`, etc.)
- Propiedad `BucketOwnerEnforced` (ACLs deshabilitadas)
- Encriptación del lado del servidor con AES-256

**Requerido:** Servir los archivos subidos a través de una distribución CloudFront con una política de Origin Access Control (OAC). El provider de uploads de Strapi debe configurarse para usar URLs firmadas o CloudFront.

---

### 11. Terraform — RDS en Subnets Privadas

**Archivos:** `terraform/rds.tf`, `terraform/network.tf`

Se agregaron dos subnets privadas (`10.0.10.0/24`, `10.0.11.0/24`) sin ruta hacia el internet gateway. El subnet group de RDS ahora usa estas subnets privadas en lugar de las públicas.

Endurecimiento adicional aplicado en RDS:
- `deletion_protection = true` — evita que un `terraform destroy` accidental elimine la base de datos
- `storage_encrypted = true` — encriptación AES-256 en reposo
- `skip_final_snapshot = false` — garantiza que se tome un snapshot antes de cualquier eliminación

---

## Gestión de Secretos

### Qué nunca debe commitearse

```
.env
.env.local
.env.*.local
terraform.tfvars
```

Todos están listados en `.gitignore`. Verificar con `git status` antes de cada commit.

### Rotación de secretos comprometidos

Si alguno de estos queda expuesto, rotarlo de inmediato:

| Secreto | Cómo rotarlo |
|---|---|
| `POSTGRES_PASSWORD` | Cambiar en la consola de RDS + actualizar `.env` + reiniciar Strapi |
| `STRAPI_APP_KEYS` | Regenerar con `node -e "require('crypto').randomBytes(16).toString('base64')"` × 4 |
| `STRAPI_API_TOKEN_SALT` | Regenerar — invalida todos los API tokens existentes (deben recrearse en Strapi Admin) |
| `STRAPI_ADMIN_JWT_SECRET` | Regenerar — cierra la sesión de todos los usuarios admin |
| `STRAPI_JWT_SECRET` | Regenerar — invalida todos los JWTs de usuarios |
| `STRAPI_API_TOKEN` | Eliminar en Strapi Admin → Settings → API Tokens y crear uno nuevo |

### Generar valores seguros

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
# o en base64
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

---

## Checklist de Producción

Antes de desplegar a producción, verificar cada ítem:

- [ ] `.env` no está commiteado al repositorio (`git status` lo muestra como untracked/ignorado)
- [ ] Todos los valores de secretos en `.env` son distintos a los placeholders de `.env.example`
- [ ] `FRONTEND_URL` está configurado con el dominio real de producción en el entorno de Strapi
- [ ] `NEXT_PUBLIC_STRAPI_HOST` está configurado con el hostname del CDN/Strapi
- [ ] El panel de administración de Strapi **no** es accesible en una IP:puerto pública — está detrás de un proxy
- [ ] Strapi Admin → Settings → Roles → Public: los permisos de escritura para `post` están deshabilitados
- [ ] `var.allowed_ssh_cidr` en `terraform.tfvars` está configurado con una IP específica, no `0.0.0.0/0`
- [ ] El bucket S3 es privado; los archivos se sirven a través de CloudFront
- [ ] RDS tiene `publicly_accessible = false` (ya configurado en el código)
- [ ] `DATABASE_SSL = "true"` en el entorno de producción (configurado en `docker-compose.prod.yml`)
- [ ] Las imágenes Docker se construyen sin el archivo `.env` (verificar con `docker inspect`)
- [ ] El puerto `5432` no está publicado al host en el compose de producción
- [ ] Los headers de seguridad están presentes — verificar con `curl -I https://tudominio.com`

---

## Seguridad de Dependencias

Ejecutar regularmente (mensual o antes de cada release):

```bash
# Frontend
cd frontend && npm audit

# CMS
cd cms && npm audit
```

Resolver los hallazgos de severidad `high` y `critical` antes de desplegar.

---

## Reporte de Vulnerabilidades

Si se descubre una vulnerabilidad de seguridad en este proyecto, no abrir un issue público en GitHub. Contactar al mantenedor directamente a la dirección de correo indicada en el `package.json` del repositorio.
