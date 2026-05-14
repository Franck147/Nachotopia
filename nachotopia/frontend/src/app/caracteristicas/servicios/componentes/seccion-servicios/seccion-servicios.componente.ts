// Componente Sección de Servicios de Nachotopia
// Lista los seis servicios disponibles en una cuadrícula de tarjetas
// con iconos SVG y precio. Los datos provienen del MascotasServicio.

import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { MascotasServicio } from '../../../../nucleo/servicios/mascotas.servicio';

@Component({
  selector: 'app-seccion-servicios',
  standalone: true,
  imports: [NgClass],
  templateUrl: './seccion-servicios.componente.html',
})
export class SeccionServiciosComponent {
  /** Servicio de mascotas inyectado para acceder a la lista de servicios */
  svc = inject(MascotasServicio);

  /** Formatea el precio añadiendo el símbolo de moneda */
  formatearPrecio(precio: number): string {
    return '$' + precio;
  }
}
