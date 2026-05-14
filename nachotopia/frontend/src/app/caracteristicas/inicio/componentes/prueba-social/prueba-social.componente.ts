// Componente de Prueba Social de Nachotopia
// Muestra estadísticas de impacto, avatares de clientes, valoraciones
// y la barra de socios/certificaciones para generar confianza

import { Component, inject } from '@angular/core';
import { MascotasServicio } from '../../../../nucleo/servicios/mascotas.servicio';

@Component({
  selector: 'app-prueba-social',
  standalone: true,
  templateUrl: './prueba-social.componente.html',
})
export class PruebaSocialComponent {
  /** Servicio de mascotas para acceder a las estadísticas */
  svc = inject(MascotasServicio);

  /** Avatares de dueños de mascotas para la fila de fotos */
  avataresMascotas = [
    { src: 'https://placehold.co/48x48/A580FF/ffffff?text=🐕', alt: 'Dueño de perro'  },
    { src: 'https://placehold.co/48x48/FFB347/ffffff?text=🐈', alt: 'Dueño de gato'   },
    { src: 'https://placehold.co/48x48/FF69B4/ffffff?text=🐇', alt: 'Dueño de conejo' },
    { src: 'https://placehold.co/48x48/7EDEC4/ffffff?text=🐩', alt: 'Dueño de caniche'},
    { src: 'https://placehold.co/48x48/A580FF/ffffff?text=🦮', alt: 'Dueño de guía'   },
    { src: 'https://placehold.co/48x48/FFB347/1A1B4B?text=🐾', alt: 'Dueño de mascota'},
  ];

  /** Organizaciones asociadas y certificadoras */
  socios = ['PetCare México', 'AMMVEPE', 'Red Refugios', 'PetFirst', 'AKC'];
}
