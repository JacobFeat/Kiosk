import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../shared/services/cart.service';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonNote
} from '@ionic/angular/standalone';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-cart',
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-button (click)="goBack()" fill="clear">
            <ion-icon name="arrow-back" slot="icon-only"></ion-icon>
          </ion-button>
        </ion-buttons>
        <ion-title>Koszyk ({{ cartService.totalItems() }})</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="cart-content">
      @if (cartService.items().length > 0) {
        <ion-list class="cart-list">
          @for (item of cartService.items(); track item.product.id) {
            <ion-item class="cart-item">
              <img
                [ngSrc]="item.product.image!"
                [alt]="item.product.name"
                width="80"
                height="80"
                class="cart-item-image"
              />
              <ion-label class="cart-item-info">
                <h3 class="item-name">{{ item.product.name }}</h3>
                <p class="item-category">{{ item.product.category.name }}</p>
                <div class="item-controls">
                  <ion-button fill="clear" size="small" (click)="decreaseQuantity(item.product.id)">
                    <ion-icon name="remove" slot="icon-only"></ion-icon>
                  </ion-button>
                  <span class="quantity">{{ item.quantity }}</span>
                  <ion-button fill="clear" size="small" (click)="increaseQuantity(item.product.id)">
                    <ion-icon name="add" slot="icon-only"></ion-icon>
                  </ion-button>
                </div>
              </ion-label>
              <ion-note slot="end" class="item-price">
                {{ (item.product.price * item.quantity).toFixed(2) }} zł
              </ion-note>
            </ion-item>
          }
        </ion-list>

        <div class="cart-summary">
          <div class="summary-row">
            <span class="summary-label">Razem:</span>
            <span class="summary-total">{{ cartService.totalPrice().toFixed(2) }} zł</span>
          </div>
          <ion-button expand="block" size="large" class="checkout-btn">
            <ion-icon name="card" slot="start"></ion-icon>
            Przejdź do płatności
          </ion-button>
        </div>
      } @else {
        <div class="empty-cart">
          <ion-icon name="bag-outline" size="large"></ion-icon>
          <h2>Koszyk jest pusty</h2>
          <p>Dodaj produkty do koszyka, aby kontynuować</p>
          <ion-button (click)="goBack()" fill="outline">
            Wróć do produktów
          </ion-button>
        </div>
      }
    </ion-content>
  `,
  styles: [`
    .cart-content {
      --background: #fafafa;
    }

    .cart-list {
      margin: 0;
      padding: 0;
    }

    .cart-item {
      --padding-start: 16px;
      --padding-end: 16px;
      --inner-padding-end: 0px;
      background: white;
      border-radius: 12px;
      margin: 8px 16px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .cart-item-image {
      width: 80px;
      height: 80px;
      object-fit: cover;
      border-radius: 8px;
      margin-right: 16px;
    }

    .cart-item-info {
      flex: 1;
    }

    .item-name {
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 4px 0;
      color: #333;
    }

    .item-category {
      font-size: 14px;
      color: #666;
      margin: 0 0 8px 0;
    }

    .item-controls {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .quantity {
      font-weight: 600;
      min-width: 24px;
      text-align: center;
    }

    .item-price {
      font-size: 16px;
      font-weight: 700;
      color: var(--ion-color-primary, #3880ff);
    }

    .cart-summary {
      padding: 16px;
      background: white;
      margin: 16px;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      padding-bottom: 16px;
      border-bottom: 2px solid #eee;
    }

    .summary-label {
      font-size: 18px;
      font-weight: 600;
      color: #333;
    }

    .summary-total {
      font-size: 24px;
      font-weight: 800;
      color: var(--ion-color-primary, #3880ff);
    }

    .checkout-btn {
      --border-radius: 12px;
      --padding-top: 16px;
      --padding-bottom: 16px;
      font-weight: 600;
      font-size: 16px;
    }

    .empty-cart {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 3rem 1rem;
      height: 50vh;
    }

    .empty-cart ion-icon {
      color: #ccc;
      margin-bottom: 16px;
    }

    .empty-cart h2 {
      color: #666;
      margin-bottom: 8px;
    }

    .empty-cart p {
      color: #999;
      margin-bottom: 24px;
    }
  `],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonIcon,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonNote,
    NgOptimizedImage
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CartComponent {
  readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  goBack() {
    this.router.navigate(['/products']);
  }

  increaseQuantity(productId: string) {
    const item = this.cartService.items().find(item => item.product.id === productId);
    if (item) {
      this.cartService.updateQuantity(productId, item.quantity + 1);
    }
  }

  decreaseQuantity(productId: string) {
    const item = this.cartService.items().find(item => item.product.id === productId);
    if (item) {
      this.cartService.updateQuantity(productId, item.quantity - 1);
    }
  }
}
