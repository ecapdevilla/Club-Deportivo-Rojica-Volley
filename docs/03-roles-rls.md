# Roles y seguridad (RLS) — Supabase

## Roles
- **admin**: acceso total al club (configuración, CRUD, reportes, cobros).
- **entrenador**: ve sus grupos, registra asistencias y notas, consulta morosos de su grupo.
- **padre**: ve datos de sus jugadores, historial de asistencias, estado de cuenta, paga y descarga recibos.

## RLS por tabla (resumen)
- `players`, `groups`, `categories`: admin todo; entrenador solo sus grupos; padre solo sus jugadores.
- `attendance`, `training_sessions`: admin todo; entrenador solo sus grupos; padre solo lectura de sus jugadores.
- `invoices`, `payments`: admin todo; padre solo sus jugadores.
- `payment_methods`: admin lectura; padre gestiona los suyos.
- `announcements`: admin crea; todos leen según audiencia.

## Implementación
- Usar `auth.uid()` + tabla `users` para obtener `club_id` y `rol`.
- Políticas por tabla con `club_id = (select club_id from users where id = auth.uid())`.
- Entrenador: adicionalmente filtrar por `group_id in (select group_id from group_coaches where coach_id = auth.uid())`.
- Padre: filtrar por `player_id in (select player_id from player_guardians where guardian_id = auth.uid())`.
