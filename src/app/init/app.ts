import { Component, inject } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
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
import { CategoryFilterService } from '../shared/services/category-filter.service';
import { FloatingCartButtonComponent } from '../shared/components/floating-cart-button/floating-cart-button.component';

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
    FloatingCartButtonComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly router = inject(Router);
  productsService = inject(ProductsList);
  categoryFilterService = inject(CategoryFilterService);

  categories = this.productsService.allCategories();
  selectedCategoryId = this.categoryFilterService.selectedCategoryId;

  selectCategory(categoryId: string | null) {
    this.categoryFilterService.selectCategory(categoryId);
    // Navigate to products list to show filtered results
    this.router.navigate(['/products']);
  }
}
