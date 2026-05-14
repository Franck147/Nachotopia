// Rutas principales de la aplicación Nachotopia
// Cada característica se carga de forma diferida (lazy loading) para mejor rendimiento

import { Routes } from '@angular/router';
import { ContenedorComponent } from './diseno/contenedor/contenedor.componente';

export const routes: Routes = [
  {
    path: '',
    component: ContenedorComponent, // Contenedor con barra de navegación y pie de página
    children: [
      {
        path: '',
        // Página de inicio — carga diferida
        loadChildren: () => import('./caracteristicas/inicio/inicio.rutas').then(m => m.RUTAS_INICIO),
      },
      {
        path: 'servicios',
        // Módulo de servicios — /servicios
        loadChildren: () => import('./caracteristicas/servicios/servicios.rutas').then(m => m.RUTAS_SERVICIOS),
      },
      {
        path: 'precios',
        // Módulo de precios — /precios
        loadChildren: () => import('./caracteristicas/precios/precios.rutas').then(m => m.RUTAS_PRECIOS),
      },
      {
        path: 'adopcion',
        // Módulo de adopción — /adopcion
        loadChildren: () => import('./caracteristicas/adopcion/adopcion.rutas').then(m => m.RUTAS_ADOPCION),
      },
      {
        path: 'preguntas',
        // Módulo de preguntas frecuentes — /preguntas
        loadChildren: () => import('./caracteristicas/preguntas/preguntas.rutas').then(m => m.RUTAS_PREGUNTAS),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
