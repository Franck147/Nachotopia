import { Routes } from '@angular/router';

export const PRICING_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../home/components/pricing/pricing.component').then(
        (m) => m.PricingComponent
      ),
  },
];
