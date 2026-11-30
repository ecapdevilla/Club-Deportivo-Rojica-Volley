# Club Deportivo Rojica Volley — Gestión integral

Aplicación web para la gestión del club de voleibol: base de datos, matrícula, mensualidades, asistencias, grupos por categoría y cobro automático por WhatsApp.

## Estructura
- `docs/` — visión, fases, modelo de datos, roles/RLS, integraciones.
- `apps/web/` — aplicación Next.js (App Router) + Supabase.
- `packages/db/` — migraciones SQL de Supabase.
- `index.html`, `demo.html` — propuesta y demo visual (marketing).

## Fases
Ver `docs/01-fases.md`. Fase actual: **Fase 1 — Cimientos**.

## Desarrollo local (app)
```bash
cd apps/web
cp .env.example .env.local
npm install
npm run dev
```

## Marketing / propuesta
- Landing: https://club-deportivo-rojica-volley.vercel.app
- Demo: https://club-deportivo-rojica-volley.vercel.app/demo.html
