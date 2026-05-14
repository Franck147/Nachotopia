// Componente de Adopción de Nachotopia
// Promueve el programa de adopción de mascotas mostrando beneficios,
// contadores de impacto e imagen ilustrativa con tarjetas flotantes

import { Component } from '@angular/core';

@Component({
  selector: 'app-adopcion',
  standalone: true,
  templateUrl: './adopcion.componente.html',
})
export class AdopcionComponent {
  /** Lista de beneficios del programa de adopción */
  beneficios = [
    {
      titulo: 'Ayuda a Salvar Vidas',
      descripcion: 'Cada adopción de nuestras protectoras asociadas financia directamente las operaciones de rescate y la atención médica.',
    },
    {
      titulo: 'Incluye Revisión Completa de Salud',
      descripcion: 'Todas las mascotas adoptables incluyen un examen veterinario completo, vacunaciones y microchip.',
    },
    {
      titulo: 'Recursos de Apoyo Dedicados',
      descripcion: 'Acceso a nuestra red de entrenadores, veterinarios y especialistas en comportamiento durante los primeros 90 días.',
    },
    {
      titulo: 'Mascotas Entrenadas y Socializadas',
      descripcion: 'Nuestro equipo trabaja con cada animal para garantizar que esté listo para un entorno familiar amoroso.',
    },
  ];

  /** Contadores de impacto del programa de adopción */
  contadores = [
    { valor: '1.200+', etiqueta: 'Mascotas Adoptadas'  },
    { valor: '50+',    etiqueta: 'Refugios Asociados'  },
    { valor: '98%',    etiqueta: 'Tasa de Éxito'       },
  ];
}
