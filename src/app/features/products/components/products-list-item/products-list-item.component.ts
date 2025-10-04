import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products-list-item',
  templateUrl: './products-list-item.component.html',
  styleUrls: ['./products-list-item.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': "'product-list-item-box'",
    tabindex: '0',
    role: 'button',
    'aria-label': 'Product item'
  }
})
export class ProductsListItemComponent {
  readonly product = input<Product>();

  readonly formattedPrice = computed(() =>
    this.product() ? `${this.product()!.price.toFixed(2)} zł` : ''
  );
}
