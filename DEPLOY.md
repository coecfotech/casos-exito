# Deploy a producción — CFO Tech Blog

Guía completa para levantar la infraestructura y configurar el deploy automático vía GitHub Actions.

---

## Visión general

```
[local] terraform apply
    → EC2 + RDS + S3 + IAM/OIDC creados en AWS

[local → EC2] primer deploy manual
    → código clonado, .env configurado, contenedores corriendo

[GitHub] configurar secrets
    → deploy automático en cada push a main
```

Una vez completados los tres bloques, cada `git push origin main` deploya solo.

---

## Bloque 1 — Infraestructura (Terraform)

### Prerrequisitos

- [Terraform](https://developer.hashicorp.com/terraform/install) instalado
- AWS CLI configurado con un usuario/rol con permisos para crear EC2, RDS, VPC, S3, IAM

```bash
aws configure
# o
export AWS_PROFILE=mi-perfil
```

### 1.1 — Preparar variables

```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars
```

Editar `terraform.tfvars` y completar:

| Variable | Descripción | Ejemplo |
|---|---|---|
| `db_password` | Password para RDS (inventalo vos, mínimo 8 chars) | `Str4piSup3r!` |
| `allowed_ssh_cidr` | Tu IP pública con máscara /32 | `181.45.23.10/32` |
| `github_repo` | Tu repo en formato `owner/repo` | `coecfotech/cfo-tech-blog` |

Tu IP pública:
```bash
curl -s https://checkip.amazonaws.com
```

Variables opcionales (los defaults son correctos para empezar):

| Variable | Default | Cuándo cambiar |
|---|---|---|
| `aws_region` | `us-east-1` | Si querés otra región |
| `vpc_cidr` | `10.42.0.0/16` | Si ya existe una VPC con ese rango |
| `ec2_key_pair_name` | `null` (usa SSM) | Si preferís SSH con clave |

### 1.2 — Verificar el plan

```bash
terraform plan -var-file=terraform.tfvars
```

Debe mostrar **30 recursos a crear, 0 a modificar, 0 a destruir**.

### 1.3 — Aplicar

```bash
terraform apply -var-file=terraform.tfvars
```

Escribir `yes` cuando lo pida. Tarda ~5 minutos (RDS es lo más lento).

### 1.4 — Anotar los outputs

Al finalizar, Terraform muestra:

```
instance_id              = "i-0abc1234def567890"
public_ip                = "54.123.45.67"
rds_endpoint             = "cfo-tech-blog-db.xxxx.us-east-1.rds.amazonaws.com:5432"
s3_bucket_name           = "cfo-tech-blog-uploads-a1b2c3d4"
github_actions_role_arn  = "arn:aws:iam::123456789012:role/cfo-tech-blog-gha-deploy"
```

Guardarlos — los necesitás en los pasos siguientes.

---

## Bloque 2 — Primer deploy manual

### 2.1 — Preparar el archivo .env de producción

Crear localmente el archivo `.env.prod` basado en `.env.example`:

```bash
cp .env.example .env.prod
```

Completar cada valor:

```dotenv
# PostgreSQL — coincidir con terraform.tfvars
POSTGRES_DB=strapi
POSTGRES_USER=strapi
POSTGRES_PASSWORD=<el mismo db_password que pusiste en terraform.tfvars>

# RDS — output de Terraform SIN el ":5432" del final
DATABASE_HOST=cfo-tech-blog-db.xxxx.us-east-1.rds.amazonaws.com

# Strapi security — generar valores aleatorios con:
# node -e "console.log(require('crypto').randomBytes(16).toString('base64'))"
# Ejecutar el comando 4 veces y separar los resultados con comas para APP_KEYS
STRAPI_APP_KEYS=valor1,valor2,valor3,valor4
STRAPI_API_TOKEN_SALT=<valor random>
STRAPI_ADMIN_JWT_SECRET=<valor random>
STRAPI_JWT_SECRET=<valor random>

# URLs — usar la IP pública del output de Terraform
NEXT_PUBLIC_STRAPI_URL=http://54.123.45.67:1337
FRONTEND_URL=http://54.123.45.67

# Dejar vacío por ahora — se completa en el paso 2.5
STRAPI_API_TOKEN=
```

### 2.2 — Conectarse al EC2

Con SSM (sin clave SSH, recomendado):
```bash
aws ssm start-session --target i-0abc1234def567890
```

Con SSH (si configuraste `ec2_key_pair_name` en Terraform):
```bash
ssh ubuntu@54.123.45.67
```

> El user_data del EC2 instala Docker automáticamente al arrancar. Si te conectás
> inmediatamente después del `terraform apply`, esperá ~2 minutos a que termine.
> Verificar con: `docker --version`

### 2.3 — Configurar el Deploy Key de GitHub

El EC2 necesita acceso de lectura al repo privado para hacer `git pull`.

En el EC2:
```bash
ssh-keygen -t ed25519 -C "deploy@cfo-tech-blog" -f /home/ubuntu/.ssh/github_deploy -N ""
cat /home/ubuntu/.ssh/github_deploy.pub
```

Copiar la clave pública que aparece. Luego en GitHub:
1. Ir a **Repo → Settings → Deploy keys → Add deploy key**
2. Title: `EC2 deploy`
3. Key: pegar la clave pública
4. Allow write access: **NO** (solo lectura)

De vuelta en el EC2, configurar SSH para que use esa clave al conectarse a GitHub:
```bash
cat >> /home/ubuntu/.ssh/config << 'EOF'
Host github.com
  IdentityFile /home/ubuntu/.ssh/github_deploy
  StrictHostKeyChecking no
EOF
chmod 600 /home/ubuntu/.ssh/config
```

Verificar que funciona:
```bash
ssh -T git@github.com
# Respuesta esperada: Hi tu-org/cfo-tech-blog! You've successfully authenticated...
```

### 2.4 — Clonar el repo y configurar el .env

En el EC2:
```bash
git clone git@github.com:tu-org/cfo-tech-blog.git /home/ubuntu/app
cd /home/ubuntu/app
```

Copiar el `.env.prod` que preparaste en el paso 2.1 (desde tu máquina local):
```bash
# Desde tu máquina local:
scp .env.prod ubuntu@54.123.45.67:/home/ubuntu/app/.env

# O si usás SSM, pegar el contenido manualmente:
# nano /home/ubuntu/app/.env
```

### 2.5 — Levantar los contenedores

En el EC2:
```bash
cd /home/ubuntu/app
docker compose -f docker-compose.prod.yml up -d --build
```

Verificar que levantaron correctamente:
```bash
docker compose -f docker-compose.prod.yml ps
docker compose -f docker-compose.prod.yml logs strapi --tail=50
```

Strapi tarda ~1 minuto en arrancar la primera vez (ejecuta migraciones en RDS).

### 2.6 — Configurar Strapi y obtener el API Token

1. Abrir en el navegador: `http://54.123.45.67:1337/admin`
2. Crear la cuenta de administrador (primera vez)
3. Ir a **Settings → API Tokens → Create new token**
   - Name: `frontend-readonly`
   - Token duration: `Unlimited`
   - Token type: `Read-only`
4. Copiar el token generado

Actualizar el `.env` en el EC2 con el token:
```bash
# En el EC2:
nano /home/ubuntu/app/.env
# Editar la línea: STRAPI_API_TOKEN=<pegar el token>
```

Reiniciar el frontend para que tome el nuevo token:
```bash
docker compose -f docker-compose.prod.yml restart frontend
```

Habilitar acceso público a los posts en Strapi:
1. Ir a **Settings → Users & Permissions Plugin → Roles → Public**
2. En la sección `Post`: habilitar `find` y `findOne`
3. Guardar

Verificar que el blog funciona: `http://54.123.45.67`

---

## Bloque 3 — Deploy automático con GitHub Actions

Desde este punto, cada `git push origin main` dispara el deploy automáticamente.

### 3.1 — Crear el environment en GitHub

1. Ir a **GitHub → Repo → Settings → Environments**
2. Click en **New environment**
3. Name: `production`
4. Guardar

### 3.2 — Cargar los secrets y variables

Dentro del environment `production`, agregar:

**Secrets** (valores sensibles, no visibles en logs):

| Nombre | Valor |
|---|---|
| `AWS_DEPLOY_ROLE_ARN` | Output `github_actions_role_arn` de Terraform |
| `EC2_INSTANCE_ID` | Output `instance_id` de Terraform |

**Variables** (visibles en logs, no sensibles):

| Nombre | Valor |
|---|---|
| `AWS_REGION` | `us-east-1` (o la región que usaste) |

### 3.3 — Verificar el primer deploy automático

Hacer un commit y push a `main`:
```bash
git add .
git commit -m "chore: trigger first automated deploy"
git push origin main
```

Ir a **GitHub → Repo → Actions** y ver el workflow `Deploy to production` corriendo.

El workflow:
1. Se autentica en AWS vía OIDC (sin credenciales guardadas)
2. Envía un SSM Run Command al EC2
3. El EC2 ejecuta `git pull` + `docker compose up --build`
4. Espera hasta 10 minutos y muestra el output completo

Una ejecución exitosa se ve así:
```
[1/60] Status: Pending
[2/60] Status: InProgress
...
[18/60] Status: Success
Deploy succeeded.
```

---

## Referencia rápida — comandos del día a día

```bash
# Ver estado de los contenedores
docker compose -f docker-compose.prod.yml ps

# Ver logs en tiempo real
docker compose -f docker-compose.prod.yml logs -f

# Reiniciar un servicio específico
docker compose -f docker-compose.prod.yml restart strapi

# Actualizar manualmente sin esperar un push
cd /home/ubuntu/app && git pull && docker compose -f docker-compose.prod.yml up -d --build

# Ver uso de recursos
docker stats
```

---

## Troubleshooting

**El workflow falla en "Send deploy command"**
- Verificar que `AWS_DEPLOY_ROLE_ARN` y `EC2_INSTANCE_ID` estén bien cargados en el environment `production`
- Verificar que el EC2 esté corriendo y que el SSM Agent esté activo: en AWS Console → EC2 → Sessions Manager → el instancia debe aparecer como `Online`

**`git pull` falla con "Permission denied"**
- El Deploy Key no está configurado o el remote del repo no usa SSH
- En el EC2: `git remote get-url origin` debe mostrar `git@github.com:...` (no `https://`)
- Si muestra HTTPS: `git remote set-url origin git@github.com:tu-org/cfo-tech-blog.git`

**Strapi no conecta a RDS**
- Verificar `DATABASE_HOST` en `.env` (sin el `:5432` del final)
- Verificar que `POSTGRES_PASSWORD` coincide con `db_password` en `terraform.tfvars`
- Los security groups ya están configurados para permitir el tráfico EC2 → RDS

**El frontend muestra datos mock en vez de Strapi**
- Verificar que `STRAPI_API_TOKEN` está completo en `.env`
- Verificar que los permisos Public están habilitados en Strapi Admin
- Reiniciar el frontend: `docker compose -f docker-compose.prod.yml restart frontend`

**El deploy tarda más de 10 minutos**
- En el EC2: `docker compose -f docker-compose.prod.yml logs` para ver qué está haciendo
- En la primera build las imágenes son más pesadas; las siguientes son más rápidas por el layer cache
