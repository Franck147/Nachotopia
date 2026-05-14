import { Component, inject } from '@angular/core';
import { EstadoModalServicio } from '../../../reservas/estado-modal.servicio';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.componente.html',
})
export class HeroComponent {
  /** Abre el modal global de reservas */
  readonly modal = inject(EstadoModalServicio);

  estadisticasHero = [
    { valor: '10K+', etiqueta: 'Mascotas Felices' },
    { valor: '50+',  etiqueta: 'Expertos'         },
    { valor: '5★',   etiqueta: 'Valoración'        },
  ];
}
