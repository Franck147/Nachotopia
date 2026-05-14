// Rutas del módulo de precios de Nachotopia
// Carga la tabla de precios de forma diferida en la ruta /precios

import { Routes } from '@angular/router';

export const RUTAS_PRECIOS: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./componentes/tabla-precios/tabla-precios.componente').then(
        (m) => m.TablaPreciosComponent
      ),
  },
];
