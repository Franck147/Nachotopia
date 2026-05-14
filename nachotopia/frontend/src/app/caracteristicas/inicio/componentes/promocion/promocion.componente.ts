// Componente de Promoción de Nachotopia
// Muestra una oferta de tiempo limitado con descuento del 20% en la primera visita
// e incluye un temporizador de cuenta regresiva reactivo usando señales Angular

import { Component, signal, OnInit, OnDestroy } from '@angular/core';

/** Interface local que representa una unidad del temporizador (valor + etiqueta) */
interface UnidadTemporizador {
  valor: string;
  etiqueta: string;
}

@Component({
  selector: 'app-promocion',
  standalone: true,
  templateUrl: './promocion.componente.html',
})
export class PromocionComponent implements OnInit, OnDestroy {
  /** ID del intervalo para poder limpiarlo en ngOnDestroy */
  private intervalId: ReturnType<typeof setInterval> | null = null;

  /** Fecha objetivo de fin de la promoción */
  private targetDate!: Date;

  /** Señal reactiva con las unidades del temporizador en español */
  temporizador = signal<UnidadTemporizador[]>([
    { valor: '02', etiqueta: 'Días' },
    { valor: '14', etiqueta: 'Hrs'  },
    { valor: '36', etiqueta: 'Min'  },
    { valor: '00', etiqueta: 'Seg'  },
  ]);

  /** Establece la fecha objetivo e inicia el intervalo de actualización cada segundo */
  ngOnInit(): void {
    this.targetDate = new Date(
      Date.now() + 2 * 24 * 60 * 60 * 1000 + 14 * 60 * 60 * 1000 + 36 * 60 * 1000
    );
    this.intervalId = setInterval(() => this.actualizar(), 1000);
  }

  /** Limpia el intervalo para evitar fugas de memoria al destruir el componente */
  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  /** Calcula y actualiza el tiempo restante en días, horas, minutos y segundos */
  private actualizar(): void {
    const diferencia = Math.max(0, this.targetDate.getTime() - Date.now());
    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const hrs  = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const min  = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const seg  = Math.floor((diferencia % (1000 * 60)) / 1000);

    this.temporizador.set([
      { valor: String(dias).padStart(2, '0'), etiqueta: 'Días' },
      { valor: String(hrs).padStart(2, '0'),  etiqueta: 'Hrs'  },
      { valor: String(min).padStart(2, '0'),  etiqueta: 'Min'  },
      { valor: String(seg).padStart(2, '0'),  etiqueta: 'Seg'  },
    ]);
  }
}
