// Rutas del módulo de preguntas frecuentes de Nachotopia
// Carga el componente de preguntas de forma diferida en la ruta /preguntas

import { Routes } from '@angular/router';

export const RUTAS_PREGUNTAS: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./componentes/preguntas.componente').then(
        (m) => m.PreguntasComponent
      ),
  },
];
