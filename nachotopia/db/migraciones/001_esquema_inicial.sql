-- ============================================================
-- Migración 001: Esquema inicial de Nachotopia
-- Ejecutar en Supabase → SQL Editor
-- ============================================================

-- Extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ─────────────────────────────────────────────────────────────
-- TABLA: clientes
-- Almacena los datos de contacto del dueño de la mascota
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS clientes (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre      TEXT        NOT NULL,
  email       TEXT        NOT NULL UNIQUE,
  telefono    TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- TABLA: mascotas
-- Cada cliente puede tener varias mascotas
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS mascotas (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  cliente_id  UUID        REFERENCES clientes(id) ON DELETE CASCADE,
  nombre      TEXT        NOT NULL,
  tipo        TEXT        NOT NULL CHECK (tipo IN ('perro','gato','conejo','cobaya','ave','otro')),
  raza        TEXT,
  edad_anios  INTEGER,
  notas       TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- TABLA: servicios
-- Catálogo de servicios que ofrece Nachotopia
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS servicios (
  id                  UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre              TEXT        NOT NULL,
  descripcion         TEXT,
  duracion_minutos    INTEGER     NOT NULL DEFAULT 60,
  precio              NUMERIC(10,2) NOT NULL,
  activo              BOOLEAN     DEFAULT TRUE,
  created_at          TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- TABLA: reservas
-- Citas agendadas (relación cliente + mascota + servicio)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS reservas (
  id              UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  cliente_id      UUID        REFERENCES clientes(id) ON DELETE SET NULL,
  mascota_id      UUID        REFERENCES mascotas(id) ON DELETE SET NULL,
  servicio_id     UUID        REFERENCES servicios(id) ON DELETE SET NULL,
  fecha           DATE        NOT NULL,
  hora            TIME        NOT NULL,
  estado          TEXT        DEFAULT 'pendiente'
                              CHECK (estado IN ('pendiente','confirmada','cancelada','completada')),
  notas           TEXT,
  precio_cobrado  NUMERIC(10,2),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  -- Evita doble reserva en el mismo horario
  CONSTRAINT sin_solapamiento UNIQUE (fecha, hora)
);

-- ─────────────────────────────────────────────────────────────
-- ÍNDICES para mejorar rendimiento en consultas frecuentes
-- ─────────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_reservas_fecha      ON reservas (fecha);
CREATE INDEX IF NOT EXISTS idx_reservas_cliente    ON reservas (cliente_id);
CREATE INDEX IF NOT EXISTS idx_reservas_estado     ON reservas (estado);
CREATE INDEX IF NOT EXISTS idx_mascotas_cliente    ON mascotas (cliente_id);
CREATE INDEX IF NOT EXISTS idx_clientes_email      ON clientes (email);

-- ─────────────────────────────────────────────────────────────
-- FUNCIÓN: actualiza updated_at automáticamente en cada UPDATE
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION actualizar_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_clientes_updated_at
  BEFORE UPDATE ON clientes
  FOR EACH ROW EXECUTE FUNCTION actualizar_updated_at();

CREATE TRIGGER trg_reservas_updated_at
  BEFORE UPDATE ON reservas
  FOR EACH ROW EXECUTE FUNCTION actualizar_updated_at();
