import { Component , Input } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.scss'],
})
export class ProductCard {
 @Input() product: any;
  cartService: any;

 addToCart() {
    this.cartService.addProduct(this.product);
  }
}
