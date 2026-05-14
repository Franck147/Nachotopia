-- ============================================================
-- ESQUEMA COMPLETO — Nachotopia
-- Archivo único para ejecutar en Supabase → SQL Editor
-- Combina las 3 migraciones en orden correcto
-- ============================================================

-- [1/3] Esquema inicial
\i migraciones/001_esquema_inicial.sql

-- [2/3] Políticas de seguridad
\i migraciones/002_politicas_seguridad.sql

-- [3/3] Datos iniciales de servicios
\i migraciones/003_datos_servicios.sql
