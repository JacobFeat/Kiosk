import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsList } from '../../../../shared/services/products-list';
import { CartService } from '../../../../shared/services/cart.service';
import { Product } from '../../models/product.model';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonTitle,
  IonContent
} from '@ionic/angular/standalone';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-products-details-container',
  templateUrl: './products-details-container.component.html',
  styleUrls: ['./products-details-container.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
    IonTitle,
    IonContent,
    NgOptimizedImage
  ]
})
export class ProductsDetailsContainerComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productsList = inject(ProductsList);
  private readonly cartService = inject(CartService);

  readonly product = computed(() => {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return null;
    return this.productsList.products().find(p => p.id === id) || null;
  });

  goBack() {
    this.router.navigate(['/']);
  }

  addToCart() {
    const product = this.product();
    if (product) {
      this.cartService.addToCart(product);
    }
  }
}
