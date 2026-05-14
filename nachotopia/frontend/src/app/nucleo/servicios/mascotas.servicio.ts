// Servicio principal de mascotas para la aplicación Nachotopia
// Centraliza todos los datos de servicios, precios, preguntas, testimonios y estadísticas
// usando señales (signals) de Angular para reactividad óptima

import { Injectable, signal, computed } from '@angular/core';
import {
  ServicioMascota,
  PlanPrecios,
  CategoriaPreguntas,
  ItemPreguntas,
  Testimonio,
  TarjetaValor,
  EstadisticaSocial,
} from '../../compartido/modelos/interfaces';

@Injectable({ providedIn: 'root' })
export class MascotasServicio {
  // ─── Señales de datos ────────────────────────────────────────────────────────

  /** Lista de servicios disponibles en Nachotopia */
  readonly servicios = signal<ServicioMascota[]>([
    {
      id: 'peluqueria',
      nombre: 'Peluquería',
      descripcion: 'Estilizado completo, baño, corte de uñas y limpieza de oídos por peluqueros certificados.',
      icono: 'tijeras',
      precio: 45,
      duracion: '60–90 min',
      color: 'bg-pastel-purple border-brand-purple/20',
      etiqueta: 'Más Popular',
    },
    {
      id: 'veterinaria',
      nombre: 'Chequeos Veterinarios',
      descripcion: 'Exámenes anuales de bienestar, vacunaciones y revisiones preventivas de salud.',
      icono: 'estetoscopio',
      precio: 60,
      duracion: '30–45 min',
      color: 'bg-pastel-mint border-brand-mint/20',
    },
    {
      id: 'adiestramiento',
      nombre: 'Adiestramiento',
      descripcion: 'Obediencia, agilidad y adiestramiento de conducta con refuerzo positivo.',
      icono: 'medalla',
      precio: 55,
      duracion: '45 min',
      color: 'bg-pastel-orange border-brand-orange/20',
    },
    {
      id: 'hospedaje',
      nombre: 'Hospedaje Nocturno',
      descripcion: 'Estancias nocturnas seguras y confortables con supervisión 24/7 y tiempo de juego.',
      icono: 'casa',
      precio: 35,
      duracion: 'Por noche',
      color: 'bg-pastel-pink border-brand-pink/20',
    },
    {
      id: 'guarderia',
      nombre: 'Guardería Diurna',
      descripcion: 'Juego en grupo supervisado y socialización en un entorno seguro y divertido.',
      icono: 'sol',
      precio: 25,
      duracion: 'Día completo',
      color: 'bg-pastel-purple border-brand-purple/20',
    },
    {
      id: 'nutricion',
      nombre: 'Planes de Nutrición',
      descripcion: 'Planes de dieta personalizados elaborados por nutricionistas certificados para una salud óptima.',
      icono: 'hoja',
      precio: 40,
      duracion: 'Mensual',
      color: 'bg-pastel-mint border-brand-mint/20',
    },
  ]);

  /** Planes de precios disponibles */
  readonly planesPrecios = signal<PlanPrecios[]>([
    {
      id: 'basico',
      nombre: 'Básico',
      precioMensual: 29,
      precioAnual: 23,
      descripcion: 'Perfecto para dueños de mascotas que están comenzando.',
      caracteristicas: [
        '1 mascota incluida',
        '1 sesión de peluquería/mes',
        'Consulta veterinaria (2/año)',
        'Soporte por email',
        'Recordatorios de salud',
      ],
      noIncluye: ['Descuentos en hospedaje', 'Reservas prioritarias', 'Planes de nutrición'],
      esPopular: false,
      etiquetaCta: 'Comenzar',
      colorBorde: 'border-gray-200',
    },
    {
      id: 'estandar',
      nombre: 'Estándar',
      precioMensual: 59,
      precioAnual: 47,
      descripcion: 'Nuestro plan más popular para familias activas con mascotas.',
      caracteristicas: [
        'Hasta 3 mascotas',
        '3 sesiones de peluquería/mes',
        'Llamadas veterinarias ilimitadas',
        'Reservas prioritarias',
        '20% dto. en hospedaje',
        'Consulta nutricional',
        'Soporte chat y teléfono',
      ],
      noIncluye: ['Veterinario 24/7 emergencias'],
      esPopular: true,
      etiquetaCta: 'Prueba Gratis 14 días',
      colorBorde: 'border-brand-purple',
    },
    {
      id: 'premium',
      nombre: 'Premium',
      precioMensual: 99,
      precioAnual: 79,
      descripcion: 'Cuidado todo incluido para dueños de mascotas exigentes.',
      caracteristicas: [
        'Mascotas ilimitadas',
        'Peluquería semanal incluida',
        'Acceso veterinario 24/7',
        'Gerente de cuidado dedicado',
        '40% dto. en hospedaje',
        'Planes de nutrición personalizados',
        'Prioridad en todo',
        'Visita a domicilio',
      ],
      noIncluye: [],
      esPopular: false,
      etiquetaCta: 'Ir Premium',
      colorBorde: 'border-gray-200',
    },
  ]);

  /** Categorías de preguntas frecuentes */
  readonly categorias = signal<CategoriaPreguntas[]>([
    { id: 'general', etiqueta: 'General', icono: 'ayuda' },
    { id: 'servicios', etiqueta: 'Servicios', icono: 'tijeras' },
    { id: 'precios', etiqueta: 'Precios', icono: 'etiqueta' },
    { id: 'politicas', etiqueta: 'Políticas', icono: 'escudo' },
  ]);

  /** Preguntas frecuentes en español */
  readonly preguntas = signal<ItemPreguntas[]>([
    {
      id: 'p1',
      categoriaId: 'general',
      pregunta: '¿Qué hace diferente a Nachotopia de otros servicios de mascotas?',
      respuesta:
        'Somos fundados y operados por apasionados dueños de mascotas. Cada miembro del equipo pasa por más de 200 horas de formación en cuidado animal y mantenemos un ratio de 1 persona por cada 4 mascotas para garantizar atención individual a cada animal.',
    },
    {
      id: 'p2',
      categoriaId: 'general',
      pregunta: '¿Qué mascotas aceptan?',
      respuesta:
        'Aceptamos perros, gatos, conejos, cobayas y aves. Algunos servicios especializados pueden variar según la especie — contáctenos para obtener más información sobre su mascota en concreto.',
    },
    {
      id: 'p3',
      categoriaId: 'servicios',
      pregunta: '¿Cuánto dura una sesión de peluquería?',
      respuesta:
        'La mayoría de las sesiones de peluquería duran entre 60 y 90 minutos dependiendo de la raza, el tamaño y el tipo de pelaje de su mascota. Le daremos una estimación de tiempo al realizar la reserva.',
    },
    {
      id: 'p4',
      categoriaId: 'servicios',
      pregunta: '¿Sus veterinarios están certificados?',
      respuesta:
        'Sí. Todo nuestro personal veterinario está completamente licenciado, asegurado y cuenta con un mínimo de 5 años de experiencia clínica. Además, trabajamos en colaboración con un hospital animal de urgencias disponible 24/7.',
    },
    {
      id: 'p5',
      categoriaId: 'precios',
      pregunta: '¿Puedo cancelar mi suscripción en cualquier momento?',
      respuesta:
        'Absolutamente. No hay contratos de permanencia. Puede cancelar, pausar o actualizar su plan en cualquier momento directamente desde su panel de control. Las cancelaciones se aplican al final del ciclo de facturación.',
    },
    {
      id: 'p6',
      categoriaId: 'precios',
      pregunta: '¿Hay prueba gratuita disponible?',
      respuesta:
        '¡Sí! Los nuevos clientes obtienen una prueba gratuita de 14 días en el plan Estándar con acceso completo a todas las funciones. No se requiere tarjeta de crédito para comenzar.',
    },
    {
      id: 'p7',
      categoriaId: 'politicas',
      pregunta: '¿Qué vacunas se requieren para el hospedaje?',
      respuesta:
        'Para la seguridad de todos los animales, el hospedaje requiere vacunas actualizadas contra la Rabia, el Moquillo (DHPP) y la Tos de las perreras (Bordetella) para perros; y Rabia más FVRCP para gatos.',
    },
    {
      id: 'p8',
      categoriaId: 'politicas',
      pregunta: '¿Cuál es su política de cancelación de citas?',
      respuesta:
        'Pedimos al menos 24 horas de anticipación para las cancelaciones. Las cancelaciones tardías (con menos de 4 horas de aviso) pueden generar un cargo del 50% del servicio. Las situaciones de emergencia siempre se gestionan con comprensión.',
    },
  ]);

  /** Testimonios de clientes satisfechos */
  readonly testimonios = signal<Testimonio[]>([
    {
      id: 't1',
      autor: 'María G.',
      nombreMascota: 'Max',
      tipoMascota: 'Golden Retriever',
      contenido:
        '"Nachotopia cambió radicalmente el cuidado de Max. El equipo de peluquería recuerda todas sus peculiaridades y las llamadas veterinarias han detectado problemas a tiempo. ¡Somos clientes de por vida!"',
      calificacion: 5,
      urlAvatar: 'https://placehold.co/64x64/A580FF/ffffff?text=MG',
    },
  ]);

  /** Tarjetas de propuesta de valor */
  readonly tarjetasValor = signal<TarjetaValor[]>([
    {
      id: 'v1',
      titulo: 'Peluqueros Expertos',
      descripcion:
        'Profesionales certificados con formación específica por raza que tratan a tu mascota como realeza.',
      icono: 'destellos',
      colorFondo: 'bg-brand-purple',
    },
    {
      id: 'v2',
      titulo: 'Atención Veterinaria Premium',
      descripcion:
        'Veterinarios licenciados, cuidado preventivo y consultas el mismo día para tu tranquilidad.',
      icono: 'corazon',
      colorFondo: 'bg-brand-orange',
    },
    {
      id: 'v3',
      titulo: 'Adopciones con Amor',
      descripcion:
        'Colaboramos con refugios locales para ayudar a cada mascota a encontrar su hogar feliz para siempre.',
      icono: 'hogar',
      colorFondo: 'bg-brand-pink',
    },
  ]);

  /** Estadísticas para la sección de prueba social */
  readonly estadisticas = signal<EstadisticaSocial[]>([
    { valor: '10K+', etiqueta: 'Mascotas Felices' },
    { valor: '4.9★', etiqueta: 'Valoración Media' },
    { valor: '50+', etiqueta: 'Expertos' },
    { valor: '99%', etiqueta: 'Satisfacción' },
  ]);

  // ─── Estado de la categoría activa en el acordeón de preguntas ───────────────

  /** Categoría actualmente seleccionada en el panel de preguntas */
  categoriaActiva = signal<string>('general');

  /** Computed: filtra las preguntas según la categoría activa */
  readonly preguntasFiltradas = computed(() =>
    this.preguntas().filter((item) => item.categoriaId === this.categoriaActiva())
  );

  // ─── Métodos ─────────────────────────────────────────────────────────────────

  /** Establece la categoría activa del panel de preguntas frecuentes */
  establecerCategoria(id: string): void {
    this.categoriaActiva.set(id);
  }
}
