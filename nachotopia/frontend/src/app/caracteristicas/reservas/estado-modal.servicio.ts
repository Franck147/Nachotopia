// Servicio global para controlar la visibilidad del modal de reservas.
// Al ser providedIn: 'root', cualquier componente puede abrir/cerrar
// el modal sin necesidad de pasar eventos entre padres e hijos.

import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class EstadoModalServicio {
  /** TRUE cuando el modal de reservas está visible */
  readonly abierto = signal(false);

  abrir(): void  { this.abierto.set(true);  }
  cerrar(): void { this.abierto.set(false); }
}
