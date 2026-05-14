// Modelos de datos para toda la aplicación Nachotopia
// Este archivo centraliza todas las interfaces TypeScript del proyecto

export interface ServicioMascota {
  id: string;
  nombre: string;
  descripcion: string;
  icono: string;       // 'tijeras' | 'estetoscopio' | 'medalla' | 'casa' | 'sol' | 'hoja'
  precio: number;
  duracion: string;
  color: string;       // clases Tailwind para el fondo de la tarjeta
  etiqueta?: string;   // badge opcional (ej: "Más Popular")
}

export interface PlanPrecios {
  id: string;
  nombre: string;
  precioMensual: number;
  precioAnual: number;
  descripcion: string;
  caracteristicas: string[];
  noIncluye: string[];
  esPopular: boolean;
  etiquetaCta: string;
  colorBorde: string;  // clase Tailwind del borde
}

export interface CategoriaPreguntas {
  id: string;
  etiqueta: string;
  icono: string;
}

export interface ItemPreguntas {
  id: string;
  categoriaId: string;
  pregunta: string;
  respuesta: string;
}

export interface Testimonio {
  id: string;
  autor: string;
  nombreMascota: string;
  tipoMascota: string;
  contenido: string;
  calificacion: number;
  urlAvatar: string;
}

export interface TarjetaValor {
  id: string;
  titulo: string;
  descripcion: string;
  icono: string;
  colorFondo: string;
}

export interface EstadisticaSocial {
  valor: string;
  etiqueta: string;
}

// ─── Reservas ────────────────────────────────────────────────

/** Datos del formulario para crear una nueva reserva */
export interface NuevaReserva {
  nombreCliente:   string;
  emailCliente:    string;
  telefonoCliente: string;
  nombreMascota:   string;
  tipoMascota:     string;
  razaMascota?:    string;
  servicioId:      string;
  fecha:           string;   // formato YYYY-MM-DD
  hora:            string;   // formato HH:MM
  notas?:          string;
}

/** Servicio disponible cargado desde Supabase */
export interface ServicioDisponible {
  id:          string;
  nombre:      string;
  precio:      number;
  duracion_minutos: number;
}

/** Reserva creada y almacenada en Supabase */
export interface Reserva {
  id:           string;
  fecha:        string;
  hora:         string;
  estado:       'pendiente' | 'confirmada' | 'cancelada' | 'completada';
  created_at:   string;
}
