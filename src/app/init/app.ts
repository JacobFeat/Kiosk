import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  IonSplitPane,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
} from '@ionic/angular/standalone';
import { ProductsList } from '../shared/services/products-list';
import {ProductsListComponent} from '../features/products/components/products-list/products-list.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    IonSplitPane,
    IonMenu,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    ProductsListComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  productsService = inject(ProductsList);

  categories = this.productsService.allCategories();
  selectedCategoryId = signal<string | null>(null);

  selectCategory(categoryId: string | null) {
    this.selectedCategoryId.set(categoryId);
  }
}
