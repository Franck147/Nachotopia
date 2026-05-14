// Rutas del módulo de adopción de Nachotopia
// Carga el componente de adopción de forma diferida en la ruta /adopcion

import { Routes } from '@angular/router';

export const RUTAS_ADOPCION: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./componentes/adopcion.componente').then(
        (m) => m.AdopcionComponent
      ),
  },
];
