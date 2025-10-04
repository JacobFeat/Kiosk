import { Routes } from '@angular/router';

export const productsRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./containers/products-list-container/products-list-container.component').then(
        (c) => c.ProductsListContainerComponent
      ),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./containers/products-details-container/products-details-container.component').then(
        (c) => c.ProductsDetailsContainerComponent
      ),
  },
];
