// Componente Tabla de Precios de Nachotopia
// Muestra los tres planes de suscripción con toggle mensual/anual,
// lista de características incluidas y botones de conversión (CTA)

import { Component, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MascotasServicio } from '../../../../nucleo/servicios/mascotas.servicio';
import { PlanPrecios } from '../../../../compartido/modelos/interfaces';

@Component({
  selector: 'app-tabla-precios',
  standalone: true,
  imports: [NgClass, RouterLink],
  templateUrl: './tabla-precios.componente.html',
})
export class TablaPreciosComponent {
  /** Servicio de mascotas inyectado para acceder a los planes de precios */
  svc = inject(MascotasServicio);

  /** Señal que indica si se muestra la facturación anual o mensual */
  esAnual = signal(false);

  /** Devuelve el precio formateado según el periodo activo */
  precioActual(plan: PlanPrecios): string {
    const precio = this.esAnual() ? plan.precioAnual : plan.precioMensual;
    return '$' + precio;
  }

  /** Devuelve el total anual formateado para el modo de facturación anual */
  facturacionAnual(plan: PlanPrecios): string {
    return '$' + plan.precioAnual * 12 + '/año';
  }

  /** Devuelve el ahorro anual respecto al precio mensual */
  ahorroAnual(plan: PlanPrecios): string {
    return '$' + (plan.precioMensual - plan.precioAnual) * 12;
  }

  /** Genera las clases CSS para la tarjeta del plan */
  clasesTarjeta(plan: PlanPrecios): string {
    const base = 'relative rounded-3xl border-2 p-8 flex flex-col transition-all duration-300';
    const tema = plan.esPopular
      ? 'shadow-brand-lg scale-105 bg-brand-navy'
      : 'bg-white';
    return `${base} ${plan.colorBorde} ${tema}`;
  }

  /** Genera las clases CSS para el botón CTA según si el plan es popular */
  clasesBoton(plan: PlanPrecios): string {
    return plan.esPopular
      ? 'bg-brand-purple text-white hover:opacity-90 shadow-brand'
      : 'bg-gray-100 text-brand-navy hover:bg-gray-200';
  }
}
