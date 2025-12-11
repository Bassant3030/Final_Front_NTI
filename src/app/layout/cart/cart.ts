import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../core/services/cart.service';
import { ICart, ICartItem } from '../../core/models/cart.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent implements OnInit {
  cart!: ICart;
  loading = true;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.loading = true;
    this.cartService.getCart().subscribe(res => {
      this.cart = res.data;
      this.loading = false;
    });
  }

  increaseQuantity(item: ICartItem) {
    this.updateQuantity(item, item.quantity + 1);
  }

  decreaseQuantity(item: ICartItem) {
    if(item.quantity > 1) {
      this.updateQuantity(item, item.quantity - 1);
    }
  }

  updateQuantity(item: ICartItem, quantity: number) {
    this.cartService.updateCartItem(item.product._id, quantity).subscribe(res => {
      this.cart = res.data;
    });
  }

  removeItem(item: ICartItem) {
    this.cartService.removeFromCart(item.product._id).subscribe(res => {
      this.cart = res.data;
    });
  }

  resetCart() {
    this.cartService.resetCart().subscribe(res => {
      this.cart = res.data;
    });
  }

  checkout() {
    this.cartService.checkoutCart().subscribe(res => {
      alert(res.message);
      if(res.data) this.cart = { ...this.cart, items: [], totalPrice: 0 };
    });
  }
}
