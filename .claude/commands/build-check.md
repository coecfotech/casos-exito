Validá que el proyecto compile correctamente antes de un commit.

Ejecutá en orden:
1. **Type check frontend**: `cd frontend && npm run type-check`
2. **Lint frontend**: `cd frontend && npm run lint`
3. **Build frontend**: `cd frontend && npm run build`
4. **Build CMS** (si hay cambios en /cms): `cd cms && npm run build`

Reportá cualquier error encontrado con el archivo y línea correspondiente.
Si todo pasa limpio, confirmá que el proyecto está listo para commitear.
