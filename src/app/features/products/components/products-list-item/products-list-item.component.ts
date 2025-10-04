import { Component, ChangeDetectionStrategy, computed, input, inject } from '@angular/core';
import { Router } from '@angular/router';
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
    'aria-label': 'Product item',
    '(click)': 'navigateToDetails()'
  }
})
export class ProductsListItemComponent {
  private readonly router = inject(Router);
  readonly product = input<Product>();

  readonly formattedPrice = computed(() =>
    this.product() ? `${this.product()!.price.toFixed(2)} zł` : ''
  );

  navigateToDetails() {
    if (this.product()) {
      this.router.navigate(['/products', this.product()!.id]);
    }
  }
}
