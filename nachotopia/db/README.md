# Base de Datos — Nachotopia

Carpeta reservada para scripts de base de datos (Supabase / PostgreSQL).

## Contenido previsto
```
db/
├── migraciones/        # Archivos SQL de migración (orden cronológico)
│   ├── 001_crear_mascotas.sql
│   ├── 002_crear_servicios.sql
│   └── 003_crear_reservas.sql
├── semillas/           # Datos de prueba (seed data)
│   └── datos_iniciales.sql
└── esquema.sql         # Esquema completo exportado desde Supabase
```

## Configuración Supabase
Reemplaza las variables de entorno en `../frontend/src/environments/environment.ts`:
```
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_ANON_KEY=eyJ...
```
