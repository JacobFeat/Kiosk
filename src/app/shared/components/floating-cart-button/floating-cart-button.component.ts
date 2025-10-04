import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import {
  IonFab,
  IonFabButton,
  IonIcon,
  IonBadge
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-floating-cart-button',
  template: `
    @if (cartService.totalItems() > 0) {
      <ion-fab vertical="bottom" horizontal="end" slot="fixed">
        <ion-fab-button (click)="navigateToCart()" class="cart-fab">
          <ion-icon name="bag"></ion-icon>
          <ion-badge class="cart-badge">{{ cartService.totalItems() }}</ion-badge>
          <div class="cart-price">{{ cartService.totalPrice().toFixed(2) }} zł</div>
        </ion-fab-button>
      </ion-fab>
    }
  `,
  styles: [`
    ion-fab {
      margin-bottom: 60px; /* Add space for price text */
    }

    .cart-fab {
      position: relative;
      --background: var(--ion-color-primary, #3880ff);
      --color: white;
      width: 70px;
      height: 70px;
      --box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    }

    .cart-badge {
      position: absolute;
      top: -5px;
      right: -5px;
      background: var(--ion-color-danger, #eb445a);
      color: white;
      border-radius: 50%;
      min-width: 22px;
      height: 22px;
      font-size: 11px;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10;
      border: 2px solid white;
    }

    .cart-price {
      position: absolute;
      bottom: -35px;
      left: 50%;
      transform: translateX(-50%);
      background: var(--ion-color-primary, #3880ff);
      color: white;
      padding: 6px 10px;
      border-radius: 14px;
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
      box-shadow: 0 3px 12px rgba(0,0,0,0.3);
      border: 1px solid rgba(255,255,255,0.2);
      z-index: 10;
    }
  `],
  imports: [IonFab, IonFabButton, IonIcon, IonBadge],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FloatingCartButtonComponent {
  readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  navigateToCart() {
    this.router.navigate(['/cart']);
  }
}
