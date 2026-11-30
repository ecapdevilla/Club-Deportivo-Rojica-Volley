# Modelo de datos — Club Deportivo Rojica Volley

Todas las tablas incluyen `club_id` (multi-tenant) y timestamps. RLS por rol.

## Tablas principales

### clubs
- id (uuid, pk)
- nombre, slug, logo_url, creado_en

### users (auth de Supabase extendido)
- id, club_id, rol (admin|entrenador|padre), nombre, email, telefono, whatsapp

### players
- id, club_id, nombre, fecha_nacimiento, documento, foto_url, categoria_id, grupo_id, tutor_principal_id, alergias, talla_uniforme, estado (activo|inactivo|lesionado), creado_en

### guardians
- id, club_id, nombre, telefono, whatsapp, email, relacion

### player_guardians (N:M)
- player_id, guardian_id, es_principal

### categories
- id, club_id, nombre (Mini, U12, ...), edad_min, edad_max

### groups
- id, club_id, categoria_id, nombre (A, B), dias (json), hora_inicio, hora_fin, sede, entrenador_id

### enrollments (matrícula)
- id, club_id, player_id, temporada, tarifa_matricula, estado (pendiente|aprobado|rechazado), fecha, documentos (json), carnet_url

### plans
- id, club_id, nombre, periodicidad (mensual|trimestral|semestral|anual), monto, descuento_porcentaje

### subscriptions
- id, club_id, player_id, plan_id, fecha_inicio, fecha_fin, estado (activa|cancelada|vencida)

### invoices
- id, club_id, player_id, subscription_id, periodo, monto, fecha_emision, fecha_vencimiento, estado (pendiente|pagado|vencido|condonado)

### payments
- id, club_id, invoice_id, monto, fecha, metodo (efectivo|transferencia|pse|tarjeta), referencia, registrado_por

### payment_methods (tokens)
- id, club_id, guardian_id, proveedor (wompi|payu), token, ultimos_4, marca, vencimiento, activo

### training_sessions
- id, club_id, group_id, fecha, hora_inicio, hora_fin, objetivos, creado_por

### attendance
- id, club_id, session_id, player_id, estado (presente|ausente|justificado|lesionado), nota

### session_notes
- id, club_id, session_id, nota

### player_notes
- id, club_id, player_id, autor_id, nota, fecha

### events
- id, club_id, titulo, descripcion, fecha_inicio, fecha_fin, tipo (torneo|partido|reunion|otro), grupo_id (nullable)

### announcements
- id, club_id, titulo, cuerpo, audiencia (club|categoria|grupo), categoria_id, group_id, canal (whatsapp|email|ambos), fecha_envio

### notifications_log
- id, club_id, destinatario, canal, tipo, estado, fecha, payload (json)

## Índices clave
- players(club_id, categoria_id, grupo_id)
- attendance(session_id, player_id) unique
- invoices(club_id, player_id, periodo)
- payments(invoice_id)
