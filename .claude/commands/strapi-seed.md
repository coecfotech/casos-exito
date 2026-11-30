Poblá Strapi con posts de prueba usando la API REST.

Prerequisitos:
- Los servicios deben estar corriendo (`docker compose up -d`)
- Debe existir un API token con permisos de escritura en `STRAPI_WRITE_TOKEN` del `.env`, o pedirle al usuario que lo provea

Creá 3 posts de prueba sobre temas de tecnología y finanzas para CFO Tech:
1. "Transformación digital en el sector financiero"
2. "Automatización de procesos con IA para CFOs"
3. "Ciberseguridad: lo que todo CFO debe saber"

Cada post debe incluir: title, slug, excerpt, content (mínimo 3 párrafos), author: "CFO Tech", tags relevantes, y debe publicarse (publishedAt).

Usá la endpoint: POST http://localhost:1337/api/posts con `Authorization: Bearer <token>`.
