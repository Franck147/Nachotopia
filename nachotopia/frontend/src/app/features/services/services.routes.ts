import { Routes } from '@angular/router';

export const SERVICES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../home/components/services-section/services-section.component').then(
        (m) => m.ServicesSectionComponent
      ),
  },
];
