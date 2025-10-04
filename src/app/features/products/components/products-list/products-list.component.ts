import { Component, ChangeDetectionStrategy, inject, input, computed } from '@angular/core';
import {ProductsList} from '../../../../shared/services/products-list';
import {IonList} from '@ionic/angular/standalone';
import {ProductsListItemComponent} from '../products-list-item/products-list-item.component';

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.scss'],
  imports: [
    IonList,
    ProductsListItemComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductsListComponent {
  private readonly productsList = inject(ProductsList);
  readonly categoryId = input<string | null>();

  readonly products = computed(() => {
    const id = this.categoryId();
    if (!id) return this.productsList.products();
    return this.productsList.products().filter(p => p.category.id === id);
  });
}
