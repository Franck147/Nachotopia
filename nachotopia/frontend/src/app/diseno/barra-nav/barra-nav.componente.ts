// Componente de barra de navegación principal de Nachotopia
// Incluye navegación de escritorio, menú móvil desplegable y efecto de scroll
// Los estilos cambian dinámicamente al hacer scroll usando señales Angular

import { Component, signal, computed, HostListener, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import { EstadoModalServicio } from '../../caracteristicas/reservas/estado-modal.servicio';

@Component({
  selector: 'app-barra-nav',
  standalone: true,
  imports: [RouterLink, NgClass],
  templateUrl: './barra-nav.componente.html',
})
export class BarraNavComponent {
  /** Servicio global para abrir el modal de reservas */
  readonly modal = inject(EstadoModalServicio);

  /** Señal que indica si la página ha sido desplazada más de 60px */
  desplazado = signal(false);

  /** Señal que controla si el menú móvil está abierto o cerrado */
  menuAbierto = signal(false);

  /** Computed: clase CSS dinámica para la barra de navegación según el desplazamiento */
  claseNav = computed(() =>
    this.desplazado()
      ? 'bg-white/95 backdrop-blur-md shadow-md'
      : 'bg-transparent'
  );

  /**
   * Enlaces de navegación — usan fragment para hacer scroll
   * a las secciones de la landing page (id="servicios", etc.)
   */
  enlacesNav = [
    { etiqueta: 'Servicios', fragmento: 'servicios' },
    { etiqueta: 'Precios',   fragmento: 'precios'   },
    { etiqueta: 'Adopción',  fragmento: 'adopcion'  },
    { etiqueta: 'FAQ',       fragmento: 'preguntas' },
  ];

  /** Alterna el estado del menú móvil entre abierto y cerrado */
  alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  /** Escucha el evento de scroll de la ventana para actualizar la señal `desplazado` */
  @HostListener('window:scroll')
  alScroll(): void {
    this.desplazado.set(window.scrollY > 60);
  }
}
