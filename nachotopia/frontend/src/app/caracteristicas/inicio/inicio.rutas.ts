// Rutas del módulo de inicio de Nachotopia
// Carga el componente de inicio de forma diferida (lazy loading)

import { Routes } from '@angular/router';

export const RUTAS_INICIO: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./inicio.componente').then((m) => m.InicioComponent),
  },
];
