-- ============================================================
-- Migración 003: Datos iniciales — Catálogo de servicios
-- Ejecutar DESPUÉS de 001 y 002
-- ============================================================

INSERT INTO servicios (nombre, descripcion, duracion_minutos, precio) VALUES
  (
    'Peluquería',
    'Estilizado completo, baño, recorte de uñas y limpieza de oídos por peluqueros certificados.',
    90, 45.00
  ),
  (
    'Chequeo Veterinario',
    'Examen de salud completo, vacunaciones y pruebas preventivas.',
    45, 60.00
  ),
  (
    'Adiestramiento',
    'Sesión de adiestramiento con refuerzo positivo para obediencia básica y comportamiento.',
    45, 55.00
  ),
  (
    'Hospedaje Nocturno',
    'Estancia nocturna en ambiente seguro y cómodo con supervisión las 24 horas.',
    1440, 35.00
  ),
  (
    'Guardería Diurna',
    'Cuidado diurno completo con juego supervisado y socialización en grupo.',
    480, 25.00
  ),
  (
    'Plan de Nutrición',
    'Consulta personalizada con nutricionista certificado y plan de dieta adaptado a tu mascota.',
    60, 40.00
  )
ON CONFLICT DO NOTHING;
