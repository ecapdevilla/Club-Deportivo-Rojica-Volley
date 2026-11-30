# Club Deportivo Rojica Volley — Visión general

Aplicación web para la gestión integral del club de voleibol: base de datos de jugadores y familias, matrícula, mensualidades, asistencias a entrenamientos, grupos por categoría y cobro automático por WhatsApp/pasarela colombiana.

## Usuarios
- **Admin**: configuración del club, categorías, grupos, tarifas, reportes.
- **Entrenador**: sus grupos, asistencias, notas de sesión.
- **Padre/Jugador**: portal propio, historial, estado de cuenta, pagos, recibos.

## Stack
- Frontend: Next.js 14 (App Router) + Tailwind + shadcn/ui
- Backend: Supabase (PostgreSQL + Auth + Storage + Edge Functions)
- Pagos: Wompi/PayU (tokenización recurrente)
- WhatsApp: WhatsApp Business Cloud API (o proveedor)
- Hosting: Vercel (app) + Supabase Cloud

## Multi-tenant
Todas las tablas llevan `club_id` para soportar varios clubes en el futuro.
