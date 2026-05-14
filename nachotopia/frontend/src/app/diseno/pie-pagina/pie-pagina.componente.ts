// Componente de pie de página (footer) de la aplicación Nachotopia
// Muestra el logotipo, suscripción al boletín, redes sociales, columnas
// de enlaces y la barra inferior con avisos legales

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pie-pagina',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pie-pagina.componente.html',
})
export class PiePaginaComponent {
  /** Redes sociales con iconos de texto para accesibilidad */
  redesSociales = [
    { etiqueta: 'Facebook',  icono: 'f'  },
    { etiqueta: 'Twitter',   icono: '𝕏'  },
    { etiqueta: 'Instagram', icono: '◎'  },
    { etiqueta: 'YouTube',   icono: '▶'  },
  ];

  /** Columnas de navegación del pie de página en español */
  columnas = [
    {
      titulo: 'Servicios',
      enlaces: [
        { etiqueta: 'Peluquería' },
        { etiqueta: 'Chequeos Veterinarios' },
        { etiqueta: 'Adiestramiento' },
        { etiqueta: 'Hospedaje' },
        { etiqueta: 'Guardería' },
        { etiqueta: 'Planes de Nutrición' },
      ],
    },
    {
      titulo: 'Empresa',
      enlaces: [
        { etiqueta: 'Sobre Nosotros' },
        { etiqueta: 'Nuestro Equipo' },
        { etiqueta: 'Trabaja con Nosotros' },
        { etiqueta: 'Blog' },
        { etiqueta: 'Prensa' },
      ],
    },
    {
      titulo: 'Soporte',
      enlaces: [
        { etiqueta: 'Centro de Ayuda' },
        { etiqueta: 'Reservar Cita' },
        { etiqueta: 'Contacto' },
        { etiqueta: 'Portal de Adopción' },
        { etiqueta: 'Atención de Urgencias' },
      ],
    },
  ];

  /** Enlacse legales del pie de página */
  enlacesLegales = ['Política de Privacidad', 'Términos de Servicio', 'Política de Cookies'];
}
