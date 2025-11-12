import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-cart',
  imports: [CommonModule,CurrencyPipe],
  standalone : true,
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
 products = [
    { id: 1, name: 'Rouge à Lèvres Velvet Matte', photo: 'lipstick.jpg', price: 18, quantity: 1 },
    { id: 2, name: 'Crème Hydratante Rose Glow', photo: 'cream.jpg', price: 24, quantity: 2 },
    { id: 3, name: 'Mascara Volume Intense', photo: 'mascara.jpg', price: 21, quantity: 1 }
  ];

  incrementQuantity(product: any) {
    product.quantity++;
  }

  decrementQuantity(product: any) {
    if (product.quantity > 1) product.quantity--;
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }

  calculateTotal() {
    return this.products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  }

  goToCheckout() {
    alert(' Redirection vers la page de paiement...');
  }
}
