# Backend — Nachotopia

## Stack recomendado

Para este proyecto, el backend tiene **dos niveles**:

---

### Nivel 1 · Supabase directo (ya implementado en frontend)
Para operaciones CRUD básicas (reservas, clientes, mascotas), el frontend Angular se
conecta directamente a Supabase. No se necesita un servidor intermedio.

```
Angular → Supabase SDK → PostgreSQL (Supabase)
```

---

### Nivel 2 · Supabase Edge Functions (recomendado para lógica de negocio)
Para lógicas que NO deben correr en el cliente:
- Envío de emails de confirmación de cita
- Integración con pasarela de pago (Stripe/Conekta)
- Webhooks externos

**Tecnología:** Deno + TypeScript (se despliegan dentro de Supabase, sin servidor propio)

```bash
# Crear una Edge Function
supabase functions new confirmar-reserva

# Desplegar
supabase functions deploy confirmar-reserva
```

Ejemplo `confirmar-reserva/index.ts`:
```typescript
import { serve } from 'https://deno.land/std/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js'

serve(async (req) => {
  const { reservaId } = await req.json()
  // Enviar email de confirmación con Resend
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${Deno.env.get('RESEND_API_KEY')}` },
    body: JSON.stringify({
      from: 'Nachotopia <citas@nachotopia.com>',
      to: cliente.email,
      subject: 'Tu cita está confirmada 🐾',
      html: `<p>¡Hola! Tu cita el ${reserva.fecha} a las ${reserva.hora} está confirmada.</p>`
    })
  })
  return new Response(JSON.stringify({ ok: true }))
})
```

---

### Nivel 3 · API Node.js + Express (solo si necesitas lógica muy compleja)
Si en el futuro se requiere un servidor propio:

**Herramientas:**
- **Runtime:** Node.js 20+
- **Framework:** Express o Fastify
- **Lenguaje:** TypeScript
- **ORM:** Prisma (conectado a la misma BD Supabase/PostgreSQL)
- **Auth:** Supabase Auth + verificación de JWT
- **Email:** Resend (más simple) o Nodemailer
- **Deploy:** Railway, Render o Fly.io

```
src/
├── rutas/
│   ├── reservas.rutas.ts
│   └── servicios.rutas.ts
├── controladores/
│   ├── reservas.controlador.ts
│   └── servicios.controlador.ts
├── servicios/
│   └── email.servicio.ts
├── middleware/
│   └── autenticacion.middleware.ts
└── index.ts
```

---

## Variables de entorno necesarias

Archivo `.env` (nunca subir a git):

```env
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_KEY=eyJ...   # Service key (solo backend, NO anon key)
RESEND_API_KEY=re_xxxx
PORT=3000
```

## Recomendación para el MVP

```
MVP actual:  Angular → Supabase directo       ✓ (ya implementado)
Siguiente:   Supabase Edge Functions          → emails + pagos
Futuro:      Node.js API si la lógica crece  → admin panel, reportes
```
