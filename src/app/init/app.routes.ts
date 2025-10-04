import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'products',
    loadChildren: () =>
      import('../features/products/products.routes').then((r) => r.productsRoutes),
  },
  {
    path: '**',
    redirectTo: 'products'
  }
];
