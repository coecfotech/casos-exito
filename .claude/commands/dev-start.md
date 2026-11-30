Levantá el ecosistema completo de desarrollo del blog CFO Tech.

Pasos:
1. Verificá que exista un archivo `.env` en la raíz del proyecto. Si no existe, copiá `.env.example` a `.env` y avisá al usuario que debe completar los valores.
2. Ejecutá `docker compose up -d` para levantar postgres, strapi y frontend.
3. Esperá ~30 segundos y luego verificá los logs con `docker compose logs --tail=20`.
4. Informá los endpoints disponibles:
   - CMS Admin: http://localhost:1337/admin
   - API REST: http://localhost:1337/api/posts
   - Frontend: http://localhost:3000
