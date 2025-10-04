import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'products',
    loadChildren: () =>
      import('../features/products/products.routes').then((r) => r.productsRoutes),
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('../features/cart/cart.component').then((c) => c.CartComponent),
  },
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'products'
  }
];
