import { Routes } from '@angular/router';

export const ADOPTION_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../home/components/adoption/adoption.component').then(
        (m) => m.AdoptionComponent
      ),
  },
];
