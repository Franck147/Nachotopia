// Componente de Preguntas Frecuentes (FAQ) de Nachotopia
// Muestra un acordeón de preguntas filtrado por categoría, con una barra lateral
// de categorías, un testimonio destacado y una invitación a chatear

import { Component, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { MascotasServicio } from '../../../nucleo/servicios/mascotas.servicio';

@Component({
  selector: 'app-preguntas',
  standalone: true,
  imports: [NgClass],
  templateUrl: './preguntas.componente.html',
})
export class PreguntasComponent {
  /** Servicio de mascotas inyectado para acceder a categorías y preguntas */
  svc = inject(MascotasServicio);

  /** Señal que almacena el ID del item del acordeón actualmente abierto */
  itemAbiertoId = signal<string | null>(null);

  /** Mapa de nombres de iconos en español a caracteres representativos */
  private readonly mapaIconos: Record<string, string> = {
    'ayuda':   '?',
    'tijeras': '#',
    'etiqueta': '$',
    'escudo':  'S',
  };

  /** Abre o cierra un item del acordeón al hacer clic sobre él */
  alternar(id: string): void {
    this.itemAbiertoId.update((actual) => (actual === id ? null : id));
  }

  /** Selecciona una categoría y resetea el item abierto del acordeón */
  seleccionarCategoria(id: string): void {
    this.svc.establecerCategoria(id);
    this.itemAbiertoId.set(null);
  }

  /** Cuenta cuántas preguntas pertenecen a una categoría dada */
  contarPorCategoria(catId: string): number {
    return this.svc.preguntas().filter((item) => item.categoriaId === catId).length;
  }

  /** Devuelve el carácter representativo para un nombre de ícono */
  iconoCategoria(icono: string): string {
    return this.mapaIconos[icono] ?? '•';
  }

  /** Genera las clases CSS para el botón de categoría según si está activa */
  claseBotonCategoria(catId: string): string {
    return this.svc.categoriaActiva() === catId
      ? 'bg-brand-purple text-white shadow-brand'
      : 'text-gray-600 hover:bg-gray-50';
  }

  /** Genera las clases CSS para la insignia de conteo de la categoría */
  claseInsignia(catId: string): string {
    return this.svc.categoriaActiva() === catId
      ? 'bg-white/20 text-white'
      : 'bg-gray-100 text-gray-400';
  }

  /** Genera las clases CSS para el ícono del acordeón según si está abierto */
  claseIconoAcordeon(itemId: string): string {
    return this.itemAbiertoId() === itemId
      ? 'bg-brand-purple text-white rotate-45'
      : 'bg-gray-100 text-gray-400';
  }
}
