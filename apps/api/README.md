# API

NestJS 12 (alpha) — base de la API del monorepo `ai-whatsapp-gateway`.

## Stack

- NestJS 12 + TypeScript (ESM)
- `@nestjs/config` (ConfigModule global)
- `@nestjs/swagger`
- `@nestjs/axios` (HttpModule global)
- `class-validator` + `class-transformer`
- ValidationPipe global
- ESLint + Prettier
- Vitest

## Scripts

```bash
pnpm start:dev   # desarrollo
pnpm build       # compilar
pnpm start:prod  # producción
pnpm lint        # ESLint
pnpm test        # unit tests
pnpm test:e2e    # e2e
```

## Endpoints

| Ruta | Descripción |
|------|-------------|
| `GET /api/health` | Health check |
| `/docs` | Swagger UI |
