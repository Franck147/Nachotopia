// Rutas del módulo de servicios de Nachotopia
// Carga la sección de servicios de forma diferida en la ruta /servicios

import { Routes } from '@angular/router';

export const RUTAS_SERVICIOS: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./componentes/seccion-servicios/seccion-servicios.componente').then(
        (m) => m.SeccionServiciosComponent
      ),
  },
];
