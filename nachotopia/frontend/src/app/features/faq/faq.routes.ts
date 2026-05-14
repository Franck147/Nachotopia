import { Routes } from '@angular/router';

export const FAQ_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../home/components/faq/faq.component').then(
        (m) => m.FaqComponent
      ),
  },
];
