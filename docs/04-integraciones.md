# Integraciones — Club Deportivo Rojica Volley

## WhatsApp Business
- Opción A: cuenta propia del club (Meta Cloud API) — costo por conversación.
- Opción B: proveedor (Twilio/360dialog) — más simple, costo por mensaje.
- Mensajes: recordatorio 3 días antes del cobro, confirmación de pago, mora (3/7/15 días), comunicados.

## Pasarela de pagos
- Wompi o PayU (Colombia).
- Tokenización de tarjeta para cobro recurrente.
- Webhooks para actualizar estado de factura/pago.
- PSE y transferencia para pago manual.

## Email
- Resend para recibos y comunicados.

## Almacenamiento
- Supabase Storage: fotos de jugadores, carnets PDF, recibos PDF.

## Cron
- Supabase Edge Functions + pg_cron: generación de facturas el día 1, intento de cobro automático, recordatorios.
