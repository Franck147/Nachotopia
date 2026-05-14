-- ============================================================
-- Migración 002: Row Level Security (RLS) de Nachotopia
-- Ejecutar DESPUÉS de 001_esquema_inicial.sql
-- ============================================================

-- Activar RLS en todas las tablas
ALTER TABLE clientes  ENABLE ROW LEVEL SECURITY;
ALTER TABLE mascotas  ENABLE ROW LEVEL SECURITY;
ALTER TABLE servicios ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservas  ENABLE ROW LEVEL SECURITY;

-- ─────────────────────────────────────────────────────────────
-- SERVICIOS: lectura pública (para mostrar en el formulario)
-- ─────────────────────────────────────────────────────────────
CREATE POLICY "servicios_lectura_publica"
  ON servicios FOR SELECT
  USING (activo = TRUE);

-- ─────────────────────────────────────────────────────────────
-- CLIENTES: cualquiera puede crear un cliente (al reservar)
-- Solo el propio usuario puede ver/editar el suyo (con auth)
-- ─────────────────────────────────────────────────────────────
CREATE POLICY "clientes_crear"
  ON clientes FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "clientes_leer_propio"
  ON clientes FOR SELECT
  USING (TRUE); -- Simplificado para MVP sin auth

-- ─────────────────────────────────────────────────────────────
-- MASCOTAS: solo creación anónima (MVP)
-- ─────────────────────────────────────────────────────────────
CREATE POLICY "mascotas_crear"
  ON mascotas FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "mascotas_leer"
  ON mascotas FOR SELECT
  USING (TRUE);

-- ─────────────────────────────────────────────────────────────
-- RESERVAS: cualquiera puede crear, todos pueden leer
-- (Fase 2: restringir a auth.uid cuando se active login)
-- ─────────────────────────────────────────────────────────────
CREATE POLICY "reservas_crear"
  ON reservas FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "reservas_leer"
  ON reservas FOR SELECT
  USING (TRUE);

-- ─────────────────────────────────────────────────────────────
-- VISTA: horarios_ocupados
-- Devuelve los slots ya reservados para evitar doble booking
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE VIEW horarios_ocupados AS
  SELECT fecha, hora
  FROM reservas
  WHERE estado IN ('pendiente', 'confirmada');
