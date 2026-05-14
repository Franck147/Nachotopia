// Componente de Propuesta de Valor de Nachotopia
// Muestra las tres ventajas principales del servicio mediante tarjetas
// coloreadas con iconos SVG. Los datos provienen del MascotasServicio.

import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { MascotasServicio } from '../../../../nucleo/servicios/mascotas.servicio';

@Component({
  selector: 'app-propuesta-valor',
  standalone: true,
  imports: [NgClass],
  templateUrl: './propuesta-valor.componente.html',
})
export class PropuestaValorComponent {
  /** Servicio de mascotas inyectado para acceder a las tarjetas de valor */
  svc = inject(MascotasServicio);
}
